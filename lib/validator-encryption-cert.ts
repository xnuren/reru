/**
 * Public X.509 certificate (PEM) used by the browser to JWE-encrypt email
 * payloads for the validator (Adyen-style client-side encryption: the
 * one-time AES key is wrapped with this cert's RSA public key via
 * RSA-OAEP-256; only the validator's private key can decrypt).
 *
 * This is PUBLIC key material — safe to ship in the client bundle. The
 * matching private key lives only on the validator host
 * (`VALIDATOR_ENCRYPTION_KEY_PATH` there). Rotate by replacing this PEM
 * and redeploying; keep both sides in sync.
 */

export const VALIDATOR_ENCRYPTION_CERT_PEM = `-----BEGIN CERTIFICATE-----
MIICxDCCAawCCQD+z0v6fq8C/zANBgkqhkiG9w0BAQsFADAkMSIwIAYDVQQDDBly
ZXJ1LXZhbGlkYXRvci1lbmNyeXB0aW9uMB4XDTI2MTIyMjE5NTcxNFoXDTM2MTIx
OTE5NTcxNFowJDEiMCAGA1UEAwwZcmVydS12YWxpZGF0b3ItZW5jcnlwdGlvbjCC
ASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoCggEBALNzLW17kVbQAC+5HJas1o8l
xU4CkCOfAzckJIbMyUEyJZ5gHe1Y2eDTR7hvHt9hyqw7uQMNQLfyW/O6IAThrBtT
EyhQN8omcVRymAUr/WY8PhEWfRhPnLSnWBFoEHPBPFxVirs8iJYNbvC795D7IErO
+ZneH2iTLb3rfNa7OQ/rUIbZVdpuODmZIBrs5bbMfkMoKzy/QvN1bj7rkG8Bfpzl
in81r0yaOJ4RlrD8edxC7rjmITiHHkqL7OGiXUj9QAs1tc/LKWwoilCiVQodmYrR
wsIejm9r6oXKLg6doedTeofo6wfN7MwYnlSNYjvhFR888Vhu0HGqVFjRHbfEHX8C
AwEAATANBgkqhkiG9w0BAQsFAAOCAQEAjxJSJ7JvnuyzpBDhOYDf4aYbq4HXkvAL
qH3rwChBvRRxxqeB5imz/OUVrO97KsA570vlCF8VreZ1G7Mf4IMnRwhHi+cIxeg6
8T13LWkbrtCh+md9eY/ExPLrR3KRnD6348DsW5ksqr2bUdpzPdlIgjhyjB1c9XAX
pZBh4m49zNM/wSW4lg+QfE2dOR26JEr2qv9x/aYr9/9ta+CvOiWZQkjRZBcj5NCB
5Evr/sVXVTHTBg/SSK0661iBt++9w9PPiGGXm/oFB3ZZ9HLTM1VJFPDZQGlIWOLx
u/MrnVFw1p4FH0mbD9JLe0bf8C8i1nUYpPhCXZaCx+jFvJCrQRpyhA==
-----END CERTIFICATE-----`;
