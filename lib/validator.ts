import "server-only";

import fs from "node:fs";
import https from "node:https";

/**
 * Server-only client for the Go email validator. Never import this from a
 * client component: it reads mTLS cert files and secret env vars from disk.
 * (The import boundary is `app/actions/validate-email.ts`, a `"use server"`
 * module — browsers only ever see the masked action result.)
 *
 * mTLS lives here. When `VALIDATOR_API_URL` is `https://` and both
 * `MTLS_CLIENT_CERT_PATH` and `MTLS_CLIENT_KEY_PATH` are set, calls go over
 * `https.request` with a shared keep-alive Agent presenting
 * `reru-frontend.crt` / `.key`; the Hyderabad nginx verifies that client
 * certificate against `reru-client-ca` (`ssl_verify_client on`) and proxies
 * to the Go validator, which itself needs no changes. `MTLS_CA_PATH`
 * optionally pins the CA that signed the validator host's certificate —
 * set it when that certificate comes from the same private CA. The cert
 * files are read once and cached in the Agent. Node's `fetch` cannot take
 * an `https.Agent`, which is why the mTLS path uses `https.request` rather
 * than an Undici dispatcher. Without the mTLS env vars (local dev), a plain
 * `fetch` to the `http://localhost:5834` validator is used.
 */

export type ValidatorResult = { status: number; text: string; retryAfter: string | null };

let mtlsAgent: https.Agent | null | undefined;
let mtlsAgentError: unknown = null;

/** Shared keep-alive mTLS agent, loaded from disk once per process. */
function getMtlsAgent(): https.Agent {
  if (mtlsAgent !== undefined) {
    if (mtlsAgent === null) throw mtlsAgentError ?? new Error("mTLS agent unavailable");
    return mtlsAgent;
  }
  try {
    const certPath = process.env.MTLS_CLIENT_CERT_PATH;
    const keyPath = process.env.MTLS_CLIENT_KEY_PATH;
    const caPath = process.env.MTLS_CA_PATH;
    mtlsAgent = new https.Agent({
      cert: certPath ? fs.readFileSync(certPath) : undefined,
      key: keyPath ? fs.readFileSync(keyPath) : undefined,
      ca: caPath ? fs.readFileSync(caPath) : undefined,
      keepAlive: true,
      maxSockets: 16,
    });
    return mtlsAgent;
  } catch (error) {
    mtlsAgent = null;
    mtlsAgentError = error;
    throw error;
  }
}

export async function callValidator(email: string, ip: string): Promise<ValidatorResult> {
  const base = (process.env.VALIDATOR_API_URL ?? "http://localhost:5834").replace(/\/$/, "");
  const url = `${base}/validate/email`;
  const payload = JSON.stringify({ email });
  const certPath = process.env.MTLS_CLIENT_CERT_PATH;
  const keyPath = process.env.MTLS_CLIENT_KEY_PATH;
  const apiKey = process.env.VALIDATOR_API_KEY_HASH ?? process.env.VALIDATOR_API_KEY;

  if (url.startsWith("https://") && certPath && keyPath) {
    const agent = getMtlsAgent();
    return await new Promise<ValidatorResult>((resolve, reject) => {
      const req = https.request(
        url,
        {
          method: "POST",
          agent,
          headers: {
            "Content-Type": "application/json",
            "X-Forwarded-For": ip,
            "X-Real-IP": ip,
            ...(apiKey ? { "X-API-Key": apiKey } : {}),
          },
          rejectUnauthorized: true,
          timeout: 20000,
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
    signal: AbortSignal.timeout(20000),
    cache: "no-store",
  });
  return { status: res.status, text: await res.text(), retryAfter: res.headers.get("retry-after") };
}
