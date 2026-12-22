import "server-only";


/**
 * Server-only client for the Go email validator. Never import this from a
 * client component: it reads secret env vars. (The import boundary is
 * `app/actions/validate-email.ts`, a `"use server"` module — browsers only
 * ever see the masked action result.)
 *
 * Transport: plain HTTPS `fetch` (no mTLS).
 *
 * Payload: the `email` argument is forwarded as-is. From the website it is
 * a JWE compact token produced in the browser (Adyen-style client-side
 * encryption — see `lib/validator-encryption-cert.ts` and
 * `encryptEmailForValidator` in the verify section), so this server never
 * sees the plaintext address; the validator detects the 5-segment token,
 * decrypts it with its private key, and checks `generationtime` freshness
 * itself. Non-browser callers (curl, tests) may still send plaintext.
 */

export type ValidatorResult = { status: number; text: string; retryAfter: string | null };

export async function callValidator(email: string, ip: string): Promise<ValidatorResult> {
  const base = (process.env.VALIDATOR_API_URL ?? "http://localhost:5834").replace(/\/$/, "");
  const url = `${base}/validate/email`;
  // Hash value preferred: the validator compares the presented key against
  // its VALIDATOR_API_KEY_HASH config (verified locally — raw presented
  // returns 401). The raw key is kept as a fallback.
  const apiKey = process.env.VALIDATOR_API_KEY_HASH ?? process.env.VALIDATOR_API_KEY;
  const payload = JSON.stringify({ email });

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Forwarded-For": ip,
      "X-Real-IP": ip,
      ...(apiKey ? { "X-API-Key": apiKey } : {}),
    },
    body: payload,
    signal: AbortSignal.timeout(20000),
    cache: "no-store",
  });
  return { status: res.status, text: await res.text(), retryAfter: res.headers.get("retry-after") };
}
