"use server";

import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { headers } from "next/headers";
import { Pool } from "pg";
import { callValidator } from "@/lib/validator";

/**
 * Free-trial email validation, as a Next.js server action. The browser
 * submits the page form to this action (same-origin); this server then
 * calls the validator service server-to-server (mTLS when the validator
 * URL is HTTPS and client cert env vars are set), so the validator
 * address/port never appears in the page and browsers never call it
 * directly. Protection lives here, at the Next.js + Redis layer:
 * trusted client IP, first-party session cookie with a per-session
 * counter, per-IP counters/strikes/bans (Postgres + Redis), and a
 * abuse log (90-day TTL, no email stored). Sessions only
 * ever receive 429s — never a permanent ban from a browser signal
 * alone, since the cookie is rotatable from a raw client.
 */
const CHECK_LIMIT = 20;
const MAX_STRIKES = 5;
const WINDOW_SECONDS = 24 * 60 * 60;
const CONTACT_EMAIL = "info@reru.io";

/**
 * Development (`next dev`) never enforces bans: local testing shares one
 * IP bucket, so strike-based permanent bans would lock out the developer.
 * The 20-check rate limit (429s) still applies in dev; only the permanent
 * ban — and presenting a validator 403 as "banned" — is disabled. Note the
 * validator service keeps its own ban list: restart it to clear a dev ban.
 */
const isDevelopment = process.env.NODE_ENV === "development";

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
    if (cached?.[0]?.result === "0" || cached?.[0]?.result === 0) return false;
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
    // Negative-cache the allowed verdict briefly so repeat checks skip Postgres.
    try {
      await redisPipeline([["SET", `ban:${ip}`, "0", "EX", 60]]);
    } catch {
      // Best-effort only.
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

/** Cloudflare Turnstile verification. Skipped while TURNSTILE_SECRET_KEY is unset. */
async function verifyTurnstile(token: string | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const form = new FormData();
    form.set("secret", secret);
    form.set("response", token);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error("Turnstile siteverify failed", error);
    return false;
  }
}

export async function validateEmailAction(
  emailInput: string,
  turnstileToken?: string,
): Promise<ValidateActionResult> {
  const email = typeof emailInput === "string" ? emailInput.trim() : "";
  if (!email) return { ok: false, kind: "invalid", message: "Email is required." };

  const sessionPromise = getOrIssueSession();
  const turnstilePromise = verifyTurnstile(turnstileToken);
  const headersList = await headers();
  const session = await sessionPromise;
  const ip = clientIp(headersList);
  const limiterOn = Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  );
  const bannedMessage = `Your IP address (${ip}) has been permanently blocked after repeated rate-limit violations. Contact ${CONTACT_EMAIL} with your IP address (${ip}) to remove restrictions.`;

  // Bot check, ban check, and rate-limit counters run concurrently:
  // latency is the slowest of the three instead of their sum. Tradeoff:
  // failed bot checks still consume quota (counters already ran), and a
  // ban verdict outranks a bot failure when both fire.
  const gatePromise = (async (): Promise<ValidateActionResult | null> => {
    if (!isDevelopment && (limiterOn || getPool())) {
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
        if (!isDevelopment && overIp && strikes !== null && strikes > MAX_STRIKES) {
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
            ? `Limit reached: ${CHECK_LIMIT} checks per IP per 24 hours. Please try again in ${formatDuration(retryAfter)}.${isDevelopment ? "" : ` Repeated violations can lead to a permanent IP ban — contact ${CONTACT_EMAIL} with your IP address (${ip}) for help.`}`
            : `Limit reached: ${CHECK_LIMIT} checks per session per 24 hours. Please try again in ${formatDuration(retryAfter)}.${isDevelopment ? "" : ` Repeated violations can lead to a permanent ban — contact ${CONTACT_EMAIL} for help.`}`,
        };
      }

      // Abuse log: truncated user-agent + language only, never the email (90-day TTL).
      // Fire-and-forget: it runs alongside the Go probe instead of adding its
      // round-trip to the critical path.
      const ua = (headersList.get("user-agent") ?? "").slice(0, 64);
      const lang = (headersList.get("accept-language") ?? "").split(",")[0]?.trim().slice(0, 32) ?? "";
      const day = new Date().toISOString().slice(0, 10);
      const record = JSON.stringify({ ua, lang, ts: new Date().toISOString() });
      void redisPipeline([
        ["RPUSH", `abuse:${ip}:${day}`, record],
        ["EXPIRE", `abuse:${ip}:${day}`, 90 * 24 * 60 * 60, "NX"],
      ]).catch((error) => console.error("Abuse log failed", error));
    }
    return null;
  })();

  const [turnstileOk, gateResult] = await Promise.all([turnstilePromise, gatePromise]);
  if (gateResult) return gateResult;
  if (!turnstileOk) {
    return { ok: false, kind: "unavailable", message: "Bot verification failed. Please try again." };
  }

  void logCheck(ip, true);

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
      console.error("Validator rejected the API key (401) — check VALIDATOR_API_KEY / VALIDATOR_API_KEY_HASH");
      return { ok: false, kind: "unavailable", message: "Validator unavailable. Please try again later." };
    }
    if (status === 200 && parsed) {
      return { ok: true, data: parsed as ValidateResponse };
    }
    if (status === 403) {
      // Dev never surfaces a ban (see isDevelopment above). The validator
      // may still have this IP on its own ban list — restart it to clear.
      if (isDevelopment) {
        console.error(
          "Validator returned 403 (its own ban list) in development — restart the validator to clear the local IP ban.",
        );
        return { ok: false, kind: "unavailable", message: "Validator unavailable. Please try again later." };
      }
      return { ok: false, kind: "banned", message: message ?? bannedMessage };
    }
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
