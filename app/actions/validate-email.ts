"use server";

import fs from "node:fs";
import https from "node:https";
import { randomBytes, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { headers } from "next/headers";
import { Pool } from "pg";

/**
 * Free-trial email validation, as a Next.js server action. The browser
 * submits the page form to this action (same-origin); this server then
 * calls the validator service server-to-server (mTLS when the validator
 * URL is HTTPS and client cert env vars are set), so the validator
 * address/port never appears in the page and browsers never call it
 * directly. Protection lives here, at the Next.js + Redis layer:
 * trusted client IP, first-party session cookie with a per-session
 * counter, per-IP counters/strikes/bans (Postgres + Redis), and a
 * short-hash abuse log (90-day TTL, no email stored). Sessions only
 * ever receive 429s — never a permanent ban from a browser signal
 * alone, since the cookie is rotatable from a raw client.
 */
const CHECK_LIMIT = 20;
const MAX_STRIKES = 5;
const WINDOW_SECONDS = 24 * 60 * 60;
const CONTACT_EMAIL = "info@reru.io";

export type ValidateResponse = {
  email?: string;
  valid?: boolean;
  bounce?: string;
  disposable?: string;
  mx_records?: Array<{ preference: number; host: string }>;
  mx_check?: { status?: string; code?: number; host?: string; detail?: string };
  smtp_check?: { status?: string; code?: number };
};

export type ValidateActionResult =
  | { ok: true; data: ValidateResponse }
  | { ok: false; kind: "invalid" | "banned" | "rate_limited" | "unavailable"; message: string };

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


type ValidatorResult = { status: number; text: string; retryAfter: string | null };

async function callValidator(email: string, ip: string): Promise<ValidatorResult> {
  const base = (process.env.VALIDATOR_API_URL ?? "http://localhost:5834").replace(/\/$/, "");
  const url = `${base}/validate/email`;
  const payload = JSON.stringify({ email });
  const certPath = process.env.MTLS_CLIENT_CERT_PATH;
  const keyPath = process.env.MTLS_CLIENT_KEY_PATH;
  const caPath = process.env.MTLS_CA_PATH;
  const apiKey = process.env.VALIDATOR_API_KEY;

  if (url.startsWith("https://") && certPath && keyPath) {
    return await new Promise<ValidatorResult>((resolve, reject) => {
      const req = https.request(
        url,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(payload),
            "X-Forwarded-For": ip,
            "X-Real-IP": ip,
            ...(apiKey ? { "X-API-Key": apiKey } : {}),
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
            resolve({
            status: res.statusCode ?? 502,
            text: Buffer.concat(chunks).toString("utf8"),
            retryAfter: (Array.isArray(res.headers["retry-after"])
              ? res.headers["retry-after"][0]
              : res.headers["retry-after"]) ?? null,
          }),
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
    headers: {
      "Content-Type": "application/json",
      "X-Forwarded-For": ip,
      "X-Real-IP": ip,
      ...(apiKey ? { "X-API-Key": apiKey } : {}),
    },
    body: payload,
    signal: AbortSignal.timeout(90000),
    cache: "no-store",
  });
  return { status: res.status, text: await res.text(), retryAfter: res.headers.get("retry-after") };
}

/**
 * Client IP from proxy headers. Only trust these when the app runs behind a
 * proxy/edge that sets them — otherwise clients can spoof the values.
 */
function clientIp(headersList: Headers): string {
  const forwarded = headersList.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headersList.get("x-real-ip") || "unknown";
}

const SESSION_COOKIE = "reru_session";

/** Valid first-party session id from the cookie, or a freshly issued one (32 random bytes, base64url). */
async function getOrIssueSession(): Promise<{ id: string }> {
  const store = await cookies();
  const existing = store.get(SESSION_COOKIE)?.value;
  if (existing && /^[A-Za-z0-9_-]{43}$/.test(existing)) return { id: existing };
  const id = randomBytes(32).toString("base64url");
  store.set(SESSION_COOKIE, id, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return { id };
}

export async function validateEmailAction(emailInput: string): Promise<ValidateActionResult> {
  const session = await getOrIssueSession();
  const email = typeof emailInput === "string" ? emailInput.trim() : "";
  if (!email) return { ok: false, kind: "invalid", message: "Email is required." };

  const headersList = await headers();
  const ip = clientIp(headersList);
  const limiterOn = Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  );
  const bannedMessage = `Your IP address (${ip}) has been permanently blocked after repeated rate-limit violations. Contact ${CONTACT_EMAIL} with your IP address (${ip}) to remove restrictions.`;

  if (limiterOn || getPool()) {
    if (await isBanned(ip)) {
      await logCheck(ip, false);
      return { ok: false, kind: "banned", message: bannedMessage };
    }
  }

  if (limiterOn) {
    let ipCount: number | null = null;
    let sessionCount: number | null = null;
    try {
      const results = await redisPipeline([
        ["INCR", `checks:${ip}`],
        ["EXPIRE", `checks:${ip}`, WINDOW_SECONDS, "NX"],
        ["INCR", `checks:session:${session.id}`],
        ["EXPIRE", `checks:session:${session.id}`, WINDOW_SECONDS, "NX"],
      ]);
      ipCount = typeof results?.[0]?.result === "number" ? results[0].result : null;
      sessionCount = typeof results?.[2]?.result === "number" ? results[2].result : null;
    } catch (error) {
      // Fail open: a Redis outage should not take the checker down.
      console.error("Redis rate-limit increment failed", error);
    }
    const overIp = ipCount !== null && ipCount > CHECK_LIMIT;
    const overSession = sessionCount !== null && sessionCount > CHECK_LIMIT;
    if (overIp || overSession) {
      const counterKey = overIp ? `checks:${ip}` : `checks:session:${session.id}`;
      const strikeKey = overIp ? `strikes:${ip}` : `strikes:session:${session.id}`;
      let strikes: number | null = null;
      try {
        strikes = await incrementWindow(strikeKey);
      } catch (error) {
        console.error("Redis strike increment failed", error);
      }
      // Only the IP path can become a permanent ban. Session strikes just
      // keep returning 429: the cookie is rotatable from a raw client, so
      // it is a correlation signal, never grounds for a permanent ban.
      if (overIp && strikes !== null && strikes > MAX_STRIKES) {
        await registerBan(ip, strikes);
        await logCheck(ip, false);
        return { ok: false, kind: "banned", message: bannedMessage };
      }
      const retryAfter = await windowTtl(counterKey);
      await logCheck(ip, false);
      return {
        ok: false,
        kind: "rate_limited",
        message: overIp
          ? `Limit reached: ${CHECK_LIMIT} checks per IP per 24 hours. Please try again in ${formatDuration(retryAfter)}. Repeated violations can lead to a permanent IP ban — contact ${CONTACT_EMAIL} with your IP address (${ip}) for help.`
          : `Limit reached: ${CHECK_LIMIT} checks per session per 24 hours. Please try again in ${formatDuration(retryAfter)}. Repeated violations can lead to a permanent ban — contact ${CONTACT_EMAIL} for help.`,
      };
    }

    // Abuse log: short UA hash + language only, never the email (90-day TTL).
    try {
      const uaHash = createHash("sha256")
        .update(headersList.get("user-agent") ?? "")
        .digest("hex")
        .slice(0, 16);
      const lang = (headersList.get("accept-language") ?? "").split(",")[0]?.trim().slice(0, 32) ?? "";
      const day = new Date().toISOString().slice(0, 10);
      const record = JSON.stringify({ uaHash, lang, ts: new Date().toISOString() });
      await redisPipeline([
        ["RPUSH", `abuse:${ip}:${day}`, record],
        ["EXPIRE", `abuse:${ip}:${day}`, 90 * 24 * 60 * 60, "NX"],
      ]);
    } catch (error) {
      console.error("Abuse log failed", error);
    }
  }

  await logCheck(ip, true);

  try {
    const { status, text, retryAfter } = await callValidator(email, ip);
    let parsed: unknown = null;
    try {
      parsed = JSON.parse(text) as unknown;
    } catch {
      parsed = null;
    }
    const parsedObj = parsed as { message?: string; error?: string } | null;
    const message = parsedObj?.message ?? parsedObj?.error;
    if (status === 401) {
      console.error("Validator rejected the API key (401) — check VALIDATOR_API_KEY");
      return { ok: false, kind: "unavailable", message: "Validator unavailable. Please try again later." };
    }
    if (status === 200 && parsed) return { ok: true, data: parsed as ValidateResponse };
    if (status === 403) return { ok: false, kind: "banned", message: message ?? bannedMessage };
    if (status === 429) {
      return {
        ok: false,
        kind: "rate_limited",
        message:
          message ??
          `Limit reached: ${CHECK_LIMIT} checks per 24 hours. Please try again in ${formatDuration(retryAfter ? Number(retryAfter) : WINDOW_SECONDS)}.`,
      };
    }
    if (status === 400) return { ok: false, kind: "invalid", message: message ?? "Email is required." };
    return {
      ok: false,
      kind: "unavailable",
      message: message ?? "Validator unavailable. Please try again later.",
    };
  } catch (error) {
    const isTimeout =
      error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
    console.error(
      `Validator call failed (${process.env.VALIDATOR_API_URL ?? "http://localhost:5834"})`,
      error,
    );
    return {
      ok: false,
      kind: "unavailable",
      message: isTimeout
        ? "The validator took too long to respond. Please try again."
        : "Validator unavailable. Please try again later.",
    };
  }
}
