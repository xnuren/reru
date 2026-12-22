import fs from "node:fs";
import path from "node:path";
import { connection } from "next/server";

/**
 * Serves the validator payload-encryption public certificate (PEM) so the
 * browser can JWE-encrypt email payloads (Adyen-style client encryption)
 * without the cert being hardcoded in the client bundle.
 *
 * The cert is public key material — safe to serve publicly. Read from
 * `VALIDATOR_ENCRYPTION_CERT_PATH` when set, else
 * `secure/validator-encryption.crt` relative to the server working
 * directory. The matching private key never leaves the validator host.
 */
export async function GET() {
  // Per-request rendering: the cert is read from disk at request time,
  // not baked into a prerender at build time.
  await connection();
  const certPath =
    process.env.VALIDATOR_ENCRYPTION_CERT_PATH ??
    path.join(process.cwd(), "secure", "validator-encryption.crt");
  let pem: string;
  try {
    pem = fs.readFileSync(certPath, "utf8");
  } catch (error) {
    console.error(`Failed to read validator encryption cert (${certPath})`, error);
    return Response.json({ error: "Encryption certificate unavailable" }, { status: 500 });
  }
  if (!pem.includes("-----BEGIN CERTIFICATE-----")) {
    console.error(`Validator encryption cert is not a PEM certificate (${certPath})`);
    return Response.json({ error: "Encryption certificate unavailable" }, { status: 500 });
  }
  return new Response(pem, {
    headers: {
      "Content-Type": "application/x-x509-ca-cert",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
