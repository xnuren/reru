import "server-only";

import fs from "node:fs";
import https from "node:https";
import tls from "node:tls";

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
 * to the Go validator, which itself needs no changes. Server-cert trust
 * comes from a bundle built in `getMtlsAgent`: the Mozilla roots bundled
 * with Node, the GlobalSign intermediate for `*.reru.io` (the Hyderabad
 * nginx serves a leaf-only chain), and any extra CA from `MTLS_CA_PATH`
 * (or `MTLS_CA_CERT_PATH`) when the host cert is signed by a private CA.
 * The cert
 * files are read once and cached in the Agent. Node's `fetch` cannot take
 * an `https.Agent`, which is why the mTLS path uses `https.request` rather
 * than an Undici dispatcher. Without the mTLS env vars (local dev), a plain
 * `fetch` to the `http://localhost:5834` validator is used.
 */

export type ValidatorResult = { status: number; text: string; retryAfter: string | null };

/**
 * GlobalSign GCC R46 AlphaSSL CA 2025 intermediate (public CA cert, fetched
 * from the leaf's AIA). The Hyderabad nginx currently serves the *.reru.io
 * leaf without its chain, which Node's bundled roots cannot complete
 * (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`); including the intermediate in the
 * agent trust bundle fixes verification regardless of server chain config.
 * The durable fix is a fullchain certificate on the nginx side.
 */
const GLOBALSIGN_INTERMEDIATE_PEM = `-----BEGIN CERTIFICATE-----
MIIFfjCCA2agAwIBAgIRAIRDWG9jliZDgTN8gBouYRgwDQYJKoZIhvcNAQELBQAw
RjELMAkGA1UEBhMCQkUxGTAXBgNVBAoTEEdsb2JhbFNpZ24gbnYtc2ExHDAaBgNV
BAMTE0dsb2JhbFNpZ24gUm9vdCBSNDYwHhcNMjUwOTE3MDI1NTMwWhcNMjkwNjIz
MDAwMDAwWjBWMQswCQYDVQQGEwJCRTEZMBcGA1UEChMQR2xvYmFsU2lnbiBudi1z
YTEsMCoGA1UEAxMjR2xvYmFsU2lnbiBHQ0MgUjQ2IEFscGhhU1NMIENBIDIwMjUw
ggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCV0s/1NfwruxzhrfoOWN/B
V8j/6KxInyuIpVJ50pmHimyU5ACjC4ST2ZyU2Ltggfc/ydc1OrTUqDyoTGjWOazH
obK+GQQtBd+MUEykZbnVCfNj14Um7UiqTGOFaOK551Etd9aE/F9/hYl+4XMXJPqC
+V3ziJbO0QQcL4/wZBvqbW3xZjqb/bcLKHttfNF+JMmO+DrT9VWyomNWVeC3Grs4
DybZLgs4RVmg8sp/Ic0quOdBjIhE+W0jYbUW6Z9HP9q2lh7UVCwn1rZ1mFTRhIXa
shGqL43uXnXfRls3T93w2dnCpgTundq28WmWuzb/RZ6kHvALQmu8f891gHfbb+kb
AgMBAAGjggFVMIIBUTAOBgNVHQ8BAf8EBAMCAYYwEwYDVR0lBAwwCgYIKwYBBQUH
AwEwEgYDVR0TAQH/BAgwBgEB/wIBADAdBgNVHQ4EFgQUo0yssb+0iO2LdNhfNDjJ
6QolnnswHwYDVR0jBBgwFoAUA1yrc4GHqMywptWU4jaWSf8FmSwwewYIKwYBBQUH
AQEEbzBtMC4GCCsGAQUFBzABhiJodHRwOi8vb2NzcC5nbG9iYWxzaWduLmNvbS9y
b290cjQ2MDsGCCsGAQUFBzAChi9odHRwOi8vc2VjdXJlLmdsb2JhbHNpZ24uY29t
L2NhY2VydC9yb290cjQ2LmNydDA2BgNVHR8ELzAtMCugKaAnhiVodHRwOi8vY3Js
Lmdsb2JhbHNpZ24uY29tL3Jvb3RyNDYuY3JsMCEGA1UdIAQaMBgwCAYGZ4EMAQIB
MAwGCisGAQQBoDIKAQMwDQYJKoZIhvcNAQELBQADggIBAFidiFkGjaslf0o1kWbY
Y1Fe0N/OtR28cj5js0b6mhb0AXgyi8m3IOBBnHFsyGb/OGpGlsfnyOCNHNc4p12Z
f8tqkqtd1qh2oks7+MvEAatwDy4NMlQYmjRpdTzTu6+HFv3waK+UOHbm1NC5s5fb
lPjio082KdjQsG+isWSCUGP7hjVjTcPioy5v0HJDYzmbX1oro7fa7potZ4vjNPRI
mMH2St+E2OphOO4NkrllXtSUw5ThyiFaymFIvWfSXSWOHIcK3HwOlUxgpgrJMDi0
ZuKX3W2+wDVRmrPJXgaX+6R/uBqtdMi2O+ebkjmS5zyk2U7sHsaa9lPQz3PS5hBv
aeW0FHeJK4Yc2yeQ/HBRL3YORG5JQdH1+P/+OJnv7s10Qjipe0tPwHccfMSprzRs
0t/2wG3b2GdTBX9JJjxWp3SJs/Bib7ScMJYyMMgrUBQ/BSCreEpvKvrsw2SAsPwY
dx7fjCpsFBM0Tdrqzc1HUm/qNgETPA6tWTMn+27ot19Q94KpnEHYL1hRyCJ5JB/6
OWVNCbn2YhtwJON6787ZbkVHOz9itAZKajPNH/nO/wB4gtlhnQb1yhZ6nG6LZAsu
gJBL58/BSqH1KWGnHyp9s7VwFJPI3LoSEqLd5BryAOQg/5P5uW339YFmbJCcqS3G
3CVvDrQnx+qrRlxBrS/QeigQ
-----END CERTIFICATE-----`;

let mtlsAgent: https.Agent | null | undefined;
let mtlsAgentError: unknown = null;
let mtlsAgentKey: string | null = null;

/**
 * Shared keep-alive mTLS agent, loaded from disk once per cert-path config.
 * The cache is keyed on the resolved paths so an env change (e.g. pinned
 * CA added/removed) recreates the agent instead of reusing stale trust.
 */
function getMtlsAgent(): https.Agent {
  const certPath = process.env.MTLS_CLIENT_CERT_PATH;
  const keyPath = process.env.MTLS_CLIENT_KEY_PATH;
  const caPath = process.env.MTLS_CA_PATH ?? process.env.MTLS_CA_CERT_PATH;
  const key = `${certPath ?? ""}|${keyPath ?? ""}|${caPath ?? ""}`;
  if (mtlsAgentKey !== key) {
    mtlsAgent = undefined;
    mtlsAgentError = null;
    mtlsAgentKey = key;
  }
  if (mtlsAgent !== undefined) {
    if (mtlsAgent === null) throw mtlsAgentError ?? new Error("mTLS agent unavailable");
    return mtlsAgent;
  }
  try {
    const caParts: string[] = [];
    if (caPath) caParts.push(fs.readFileSync(caPath, "utf8"));
    caParts.push(GLOBALSIGN_INTERMEDIATE_PEM);
    const rootCerts = (tls as { rootCertificates?: readonly string[] }).rootCertificates;
    if (rootCerts?.length) caParts.push(...rootCerts);
    mtlsAgent = new https.Agent({
      cert: certPath ? fs.readFileSync(certPath) : undefined,
      key: keyPath ? fs.readFileSync(keyPath) : undefined,
      ca: caParts.join("\n"),
      keepAlive: true,
      maxSockets: 16,
    });
    return mtlsAgent;
  } catch (error) {
    mtlsAgent = null;
    mtlsAgentError = new Error(
      `Failed to load mTLS client cert/key (MTLS_CLIENT_CERT_PATH=${certPath ?? "<unset>"}, MTLS_CLIENT_KEY_PATH=${keyPath ?? "<unset>"}): ${error instanceof Error ? error.message : String(error)}`,
    );
    throw mtlsAgentError;
  }
}

export async function callValidator(email: string, ip: string): Promise<ValidatorResult> {
  const base = (process.env.VALIDATOR_API_URL ?? "http://localhost:5834").replace(/\/$/, "");
  const url = `${base}/validate/email`;
  const payload = JSON.stringify({ email });
  const certPath = process.env.MTLS_CLIENT_CERT_PATH;
  const keyPath = process.env.MTLS_CLIENT_KEY_PATH;
  // Raw key preferred (matches the deployed validator's config); the hash
  // value is accepted by the local validator and kept as a fallback.
  const apiKey = process.env.VALIDATOR_API_KEY ?? process.env.VALIDATOR_API_KEY_HASH;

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
