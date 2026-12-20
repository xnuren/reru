import fs from "node:fs";
import https from "node:https";
import { NextResponse } from "next/server";
import { Pool } from "pg";

/**
 * Validation proxy with abuse limits. The browser calls this route; this
 * server then calls the validator service server-to-server (mTLS when the
 * validator URL is HTTPS and client cert env vars are set), so browsers
 * never hold certificates and never call the validator directly.
 *
 * Limits (per IP, rolling 24h window, counters in Redis, bans in Postgres):
 * - 20 checks per IP per 24 hours, then HTTP 429.
 * - More than 5 HTTP 429 responses (strikes) within the window permanently
 *   bans the IP (recorded in Postgres, mirrored in Redis).
 * Unbanning is manual: delete the row from `banned_ips` and the
 * `ban:<ip>` key from Redis.
 */
const CHECK_LIMIT = 20;
const MAX_STRIKES = 5;
const WINDOW_SECONDS = 24 * 60 * 60;
const CONTACT_EMAIL = "info@reru.io";

type RedisResult = { result?: unknown };

async function redisPipeline(commands: (string | number)[][]): Promise<RedisResult[] | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Redis pipeline failed: ${res.status}`);
  return (await res.json()) as RedisResult[];
}

const globalForPg = globalThis as unknown as { __reruPgPool?: Pool | null };

function getPool(): Pool | null {
  if (globalForPg.__reruPgPool !== undefined) return globalForPg.__reruPgPool;
  const uri = process.env.POSTGRES_URI;
  if (!uri) {
    globalForPg.__reruPgPool = null;
    return null;
  }
  const local = uri.includes("localhost") || uri.includes("127.0.0.1");
  globalForPg.__reruPgPool = new Pool({
    connectionString: uri,
    // Hosted Postgres (Neon/Supabase/etc.) requires TLS; local dev does not.
    ssl: local ? false : { rejectUnauthorized: false },
    max: 5,
  });
  return globalForPg.__reruPgPool;
}

let schemaPromise: Promise<void> | null = null;

async function ensureSchema(): Promise<void> {
  const db = getPool();
  if (!db) return;
  schemaPromise ??= (async () => {
    await db.query(
      `CREATE TABLE IF NOT EXISTS banned_ips (
         ip TEXT PRIMARY KEY,
         reason TEXT NOT NULL,
         strikes INTEGER NOT NULL DEFAULT 0,
         banned_at TIMESTAMPTZ NOT NULL DEFAULT now()
       )`,
    );
    await db.query(
      `CREATE TABLE IF NOT EXISTS check_log (
         id BIGSERIAL PRIMARY KEY,
         ip TEXT NOT NULL,
         allowed BOOLEAN NOT NULL,
         created_at TIMESTAMPTZ NOT NULL DEFAULT now()
       )`,
    );
    await db.query(
      `CREATE INDEX IF NOT EXISTS idx_check_log_ip_created ON check_log (ip, created_at DESC)`,
    );
  })();
  await schemaPromise;
}

async function logCheck(ip: string, allowed: boolean): Promise<void> {
  const db = getPool();
  if (!db) return;
  try {
    await ensureSchema();
    await db.query("INSERT INTO check_log (ip, allowed) VALUES ($1, $2)", [ip, allowed]);
  } catch (error) {
    console.error("check_log insert failed", error);
  }
}

async function isBanned(ip: string): Promise<boolean> {
  try {
    const cached = await redisPipeline([["GET", `ban:${ip}`]]);
    if (cached?.[0]?.result === "1" || cached?.[0]?.result === 1) return true;
  } catch (error) {
    console.error("Redis ban check failed", error);
  }
  const db = getPool();
  if (!db) return false;
  try {
    await ensureSchema();
    const { rows } = await db.query("SELECT 1 FROM banned_ips WHERE ip = $1 LIMIT 1", [ip]);
    if (rows.length > 0) {
      try {
        await redisPipeline([["SET", `ban:${ip}`, "1"]]);
      } catch {
        // Redis mirror is best-effort; Postgres stays authoritative.
      }
      return true;
    }
  } catch (error) {
    console.error("Postgres ban check failed", error);
  }
  return false;
}

async function registerBan(ip: string, strikes: number): Promise<void> {
  const db = getPool();
  if (db) {
    try {
      await ensureSchema();
      await db.query(
        `INSERT INTO banned_ips (ip, reason, strikes) VALUES ($1, $2, $3)
         ON CONFLICT (ip) DO NOTHING`,
        [ip, "rate_limit_429_repeated", strikes],
      );
    } catch (error) {
      console.error("Postgres ban insert failed", error);
    }
  }
  try {
    await redisPipeline([["SET", `ban:${ip}`, "1"]]);
  } catch (error) {
    console.error("Redis ban set failed", error);
  }
}

/** INCR with a rolling 24h TTL set only on the first hit in the window. */
async function incrementWindow(key: string): Promise<number | null> {
  const results = await redisPipeline([
    ["INCR", key],
    ["EXPIRE", key, WINDOW_SECONDS, "NX"],
  ]);
  const value = results?.[0]?.result;
  return typeof value === "number" ? value : null;
}

async function windowTtl(key: string): Promise<number> {
  try {
    const results = await redisPipeline([["TTL", key]]);
    const value = results?.[0]?.result;
    return typeof value === "number" && value > 0 ? value : WINDOW_SECONDS;
  } catch {
    return WINDOW_SECONDS;
  }
}

function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.ceil((totalSeconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

function bannedResponse(ip: string): NextResponse {
  return NextResponse.json(
    {
      error: "ip_banned",
      message: `Your IP address (${ip}) has been permanently blocked after repeated rate-limit violations. Contact ${CONTACT_EMAIL} with your IP address (${ip}) to remove restrictions.`,
    },
    { status: 403 },
  );
}

type ValidatorResult = { status: number; text: string };

async function callValidator(email: string): Promise<ValidatorResult> {
  const base = (process.env.VALIDATOR_API_URL ?? "http://localhost:5834").replace(/\/$/, "");
  const url = `${base}/validate/email`;
  const payload = JSON.stringify({ email });
  const certPath = process.env.MTLS_CLIENT_CERT_PATH;
  const keyPath = process.env.MTLS_CLIENT_KEY_PATH;
  const caPath = process.env.MTLS_CA_PATH;

  if (url.startsWith("https://") && certPath && keyPath) {
    return await new Promise<ValidatorResult>((resolve, reject) => {
      const req = https.request(
        url,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(payload),
          },
          cert: fs.readFileSync(certPath),
          key: fs.readFileSync(keyPath),
          ca: caPath ? fs.readFileSync(caPath) : undefined,
          rejectUnauthorized: true,
          timeout: 90000,
        },
        (res) => {
          const chunks: Buffer[] = [];
          res.on("data", (chunk) => chunks.push(chunk as Buffer));
          res.on("end", () =>
            resolve({ status: res.statusCode ?? 502, text: Buffer.concat(chunks).toString("utf8") }),
          );
        },
      );
      req.on("timeout", () => req.destroy(new Error("Validator request timed out")));
      req.on("error", reject);
      req.end(payload);
    });
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    signal: AbortSignal.timeout(90000),
    cache: "no-store",
  });
  return { status: res.status, text: await res.text() };
}

/**
 * Client IP from proxy headers. Only trust these when the app runs behind a
 * proxy/edge that sets them — otherwise clients can spoof the values.
 */
function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  let email = "";
  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body?.email === "string" ? body.email.trim() : "";
  } catch {
    email = "";
  }
  if (!email) {
    return NextResponse.json({ message: "Email is required." }, { status: 400 });
  }

  const ip = clientIp(request);
  const limiterOn = Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  );

  if (limiterOn || getPool()) {
    if (await isBanned(ip)) {
      await logCheck(ip, false);
      return bannedResponse(ip);
    }
  }

  if (limiterOn) {
    let count: number | null = null;
    try {
      count = await incrementWindow(`checks:${ip}`);
    } catch (error) {
      // Fail open: a Redis outage should not take the checker down.
      console.error("Redis rate-limit increment failed", error);
    }
    if (count !== null && count > CHECK_LIMIT) {
      let strikes: number | null = null;
      try {
        strikes = await incrementWindow(`strikes:${ip}`);
      } catch (error) {
        console.error("Redis strike increment failed", error);
      }
      if (strikes !== null && strikes > MAX_STRIKES) {
        await registerBan(ip, strikes);
        await logCheck(ip, false);
        return bannedResponse(ip);
      }
      const retryAfter = await windowTtl(`checks:${ip}`);
      await logCheck(ip, false);
      return NextResponse.json(
        {
          error: "rate_limited",
          message: `Limit reached: ${CHECK_LIMIT} checks per IP per 24 hours. Please try again in ${formatDuration(retryAfter)}. Repeated violations can lead to a permanent IP ban — contact ${CONTACT_EMAIL} with your IP address (${ip}) for help.`,
        },
        { status: 429, headers: { "Retry-After": String(retryAfter) } },
      );
    }
  }

  await logCheck(ip, true);

  try {
    const { status, text } = await callValidator(email);
    try {
      return NextResponse.json(JSON.parse(text) as unknown, { status });
    } catch {
      return new NextResponse(text, {
        status,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
  } catch (error) {
    const isTimeout =
      error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
    console.error(
      `Validator call failed (${process.env.VALIDATOR_API_URL ?? "http://localhost:5834"})`,
      error,
    );
    return NextResponse.json(
      {
        message: isTimeout
          ? "The validator took too long to respond. Please try again."
          : "Validator unavailable. Please try again later.",
      },
      { status: isTimeout ? 504 : 502 },
    );
  }
}
