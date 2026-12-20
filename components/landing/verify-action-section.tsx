"use client";

import { useRef, useState, type FormEvent } from "react";
import { Archivo_Narrow } from "next/font/google";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { SectionVerticals } from "@/components/landing/section-verticals";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

type Result = { ok: boolean; message: string };

type ValidateResponse = {
  email?: string;
  valid?: boolean;
  bounce?: string;
  disposable?: string;
  mx_records?: Array<{ preference: number; host: string }>;
  mx_check?: { status?: string; code?: number; host?: string; detail?: string };
  smtp_check?: { status?: string; code?: number };
};

function ResultRow({ label, value, delay }: { label: string; value: string; delay?: number }) {
  return (
    <div
      className="animate-write-in flex items-baseline justify-between gap-6 py-1.5"
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      <span className={`${archivoNarrow.className} text-[12px] tracking-[0.08em] text-black/50 dark:text-white/50 uppercase`}>{label}</span>
      <span className="text-right text-sm text-black/85 dark:text-white/85">{value}</span>
    </div>
  );
}

/** Validation result card (right side of the panel): header email, dotted line below, then the details. */
function ResultCard({
  data,
  email,
  error,
  loading,
}: {
  data: ValidateResponse | null;
  email: string;
  error: string | null;
  loading: boolean;
}) {
  if (!data && !error && !loading) return null;
  const displayEmail = data?.email ?? email;
  const domain = displayEmail.includes("@") ? displayEmail.slice(displayEmail.indexOf("@") + 1) : "—";
  const yn = (v?: string) => (v ? (v.toLowerCase() === "yes" ? "Yes" : v.toLowerCase() === "no" ? "No" : v) : "—");
  const mxFailed = !!data && !data.mx_records?.length && !!data.mx_check?.detail?.includes("no MX");
  const disposable = mxFailed ? "Not checked" : yn(data?.disposable);
  const heading = "mt-6 font-[family-name:var(--font-manrope)] text-lg font-medium tracking-tight text-black dark:text-white";

  return (
    <div className="animate-pixel-in relative h-full bg-[#F4F4F5] p-6 dark:bg-black">
      {/* Film grain over the blue wash, same treatment as the warmup chart panel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`,
          backgroundSize: "180px 180px",
        }}
      />
      {[
        "inset-x-0 bottom-0 h-px text-black/20 dark:text-white/20 [background-image:repeating-linear-gradient(to_right,currentColor_0px,currentColor_2px,transparent_2px,transparent_8px)]",
        "inset-y-0 left-0 w-px text-black/20 dark:text-white/20 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_2px,transparent_2px,transparent_8px)]",
        "inset-y-0 right-0 w-px text-black/20 dark:text-white/20 [background-image:repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_2px,transparent_2px,transparent_8px)]",
      ].map((edge) => (
        <span key={edge} aria-hidden className={`absolute ${edge}`} />
      ))}
      {/* Corner marks: T at the top corners, ⊥ at the bottom corners */}
      <span aria-hidden className="absolute top-0 left-0 h-px w-[18px] -translate-x-1/2 bg-black/40 dark:bg-white/60" />
      <span aria-hidden className="absolute top-0 left-0 h-[9px] w-px bg-black/40 dark:bg-white/60" />
      <span aria-hidden className="absolute top-0 right-0 h-px w-[18px] translate-x-1/2 bg-black/40 dark:bg-white/60" />
      <span aria-hidden className="absolute top-0 right-0 h-[9px] w-px bg-black/40 dark:bg-white/60" />
      <span aria-hidden className="absolute bottom-0 left-0 h-px w-[18px] -translate-x-1/2 bg-black/40 dark:bg-white/60" />
      <span aria-hidden className="absolute bottom-0 left-0 h-[9px] w-px bg-black/40 dark:bg-white/60" />
      <span aria-hidden className="absolute right-0 bottom-0 h-px w-[18px] translate-x-1/2 bg-black/40 dark:bg-white/60" />
      <span aria-hidden className="absolute right-0 bottom-0 h-[9px] w-[2px] bg-black/50 dark:bg-white/80" />
      <div className="animate-write-in -mx-6 -mt-6 mb-5 bg-[#0052FF] px-6 py-4">
        <p className="min-w-0 flex-1 truncate text-lg font-medium text-white uppercase">
          {displayEmail || "No email checked yet"}
        </p>
      </div>

      {error ? (
        <p className="animate-write-in mt-5 text-sm leading-relaxed text-black/60 dark:text-white/60">{error}</p>
      ) : data ? (
        <>
          <h3 className={`${heading} animate-write-in`} style={{ animationDelay: "45ms" }}>
            General
          </h3>
          <ResultRow label="Domain" value={domain} delay={90} />
          <ResultRow label="Status" value={data ? (data.valid ? "Valid" : "Invalid") : "—"} delay={135} />
          <ResultRow label="Bounce" value={yn(data?.bounce)} delay={180} />
          <ResultRow label="Disposable" value={disposable} delay={225} />

          <h3 className={`${heading} animate-write-in`} style={{ animationDelay: "270ms" }}>
            Mail Server
          </h3>
          <ResultRow label="First MX" value={data?.mx_records?.[0]?.host ?? "—"} delay={315} />
          <ResultRow label="MX Records" value={data?.mx_records ? `${data.mx_records.length} records` : "—"} delay={360} />
        </>
      ) : (
        <div className="mt-6 space-y-3" aria-hidden>
          <div className="animate-write-in h-3.5 w-3/4 bg-[#0052FF]/20" />
          <div className="animate-write-in h-3.5 w-1/2 bg-[#0052FF]/20" style={{ animationDelay: "60ms" }} />
          <div className="animate-write-in h-3.5 w-2/3 bg-[#0052FF]/20" style={{ animationDelay: "120ms" }} />
        </div>
      )}
    </div>
  );
}

export function VerifyActionSection() {
  const [result, setResult] = useState<Result | null>(null);
  const [email, setEmail] = useState("");
  const at = email.indexOf("@");
  const beforeAt = at >= 0 ? email.slice(0, at) : email;
  const fromAt = at >= 0 ? email.slice(at) : "";

  const [loading, setLoading] = useState(false);
  const [apiData, setApiData] = useState<ValidateResponse | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [btnWidth, setBtnWidth] = useState<number | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    const value = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (btnRef.current) setBtnWidth(btnRef.current.offsetWidth);
    setResult(null);
    setApiData(null);
    setApiError(null);
    setSubmittedEmail(value);
    setLoading(true);
    const started = Date.now();
    try {
      const res = await fetch("/api/validate/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
        signal: AbortSignal.timeout(120000),
      });
      const payload = (await res.json().catch(() => null)) as
        | (ValidateResponse & { message?: string })
        | null;
      if (res.status === 429 || res.status === 403 || res.status === 504) {
        setApiError(
          payload?.message ??
            "Too many checks from your IP. Please try again later, or contact info@reru.io with your IP address for help.",
        );
      } else if (!res.ok) {
        throw new Error(`Validator responded ${res.status}`);
      } else {
        setApiData(payload as ValidateResponse);
      }
    } catch {
      setApiError("Couldn't reach the validator. Make sure the API is running, then try again.");
    } finally {
      const wait = Math.max(0, 900 - (Date.now() - started));
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
      setLoading(false);
    }
  };

  return (
    <section
      id="verify-action"
      className="relative isolate flex scroll-mt-10 flex-col overflow-hidden bg-white dark:bg-[#05070D]"
    >

      <div className="relative mx-auto flex w-full max-w-[calc(100%-2.5rem)] flex-1 flex-col justify-end px-5 pt-12 pb-20 sm:max-w-[calc(100%-4rem)] sm:px-8 sm:pt-16 sm:pb-24 md:max-w-[calc(100%-5rem)] md:px-10 md:pt-20 md:pb-28">
      <SectionVerticals fadeTop />
        <div data-reveal className="flex w-full flex-col items-start py-8 text-left">
          {/* Horizontal dotted line above the block, full section width, intersecting the verticals */}
          <div
            aria-hidden
            className="relative -ml-10 h-px w-screen sm:-ml-16 md:-ml-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, var(--dot-line) 0px, var(--dot-line) 2px, transparent 2px, transparent 8px)",
            }}
          />

          <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-12">
            <div className="flex w-full max-w-3xl flex-col items-start">
          <h2 className="mt-8 max-w-2xl font-[family-name:var(--font-manrope)] text-3xl leading-[1.08] font-medium tracking-tight text-pretty text-black dark:text-white sm:text-4xl md:text-5xl md:leading-[1.06]">
            Check an email before it reaches your list.
          </h2>

          <p
            className={`${archivoNarrow.className} mt-5 max-w-xl text-left text-[12px] leading-relaxed tracking-[0.08em] text-black/40 dark:text-white/40 uppercase sm:text-sm`}
          >
            We test syntax, mail-server records, and deliverability signals. Try one address
            free, no account needed.
          </p>

          <form
            onSubmit={onSubmit}
            className="mt-20 flex h-12 w-full max-w-xl items-stretch bg-[#F4F4F5] dark:bg-white sm:mt-24"
          >
            <label htmlFor="verify-action-email" className="sr-only">
              Email address
            </label>
            <div className="relative min-w-0 flex-1">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center overflow-hidden px-4 font-[family-name:var(--font-overused-grotesk)] text-lg leading-7 font-normal tracking-tight whitespace-pre text-black"
              >
                {email ? (
                  <>
                    <span>{beforeAt}</span>
                    {fromAt ? <span className="text-[#0052FF]">{fromAt}</span> : null}
                  </>
                ) : (
                  <span className="text-black/45">reru@gmail.com</span>
                )}
              </div>
              <input
                id="verify-action-email"
                name="email"
                type="text"
              inputMode="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-full w-full min-w-0 bg-transparent px-4 font-[family-name:var(--font-overused-grotesk)] text-lg leading-7 font-normal tracking-tight text-transparent caret-black outline-none"
              />
            </div>
            <button
              type="submit"
              ref={btnRef}
              disabled={loading}
              onClick={() => {
                if (btnRef.current) setBtnWidth(btnRef.current.offsetWidth);
              }}
              className={`group relative inline-flex h-full items-center justify-center gap-1.5 overflow-hidden bg-black font-[family-name:var(--font-overused-grotesk)] dark:bg-[#0052FF] dark:hover:bg-[#0047db] text-lg font-normal tracking-tight text-white transition-[width] duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] motion-reduce:transition-none ${
                loading ? "w-12 rounded-none px-0" : "rounded-none px-5"
              }`}
              style={btnWidth ? { width: loading ? 48 : btnWidth } : undefined}
            >
              <span
                className={`flex items-center gap-1.5 transition-all duration-300 ${
                  loading ? "scale-50 opacity-0" : "scale-100 opacity-100"
                }`}
              >
                Check Email
                <ArrowUpRight
                  className="size-5 text-[#7aa5ff] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-white"
                  aria-hidden
                />
              </span>
              <Loader2
                aria-hidden
                className={`absolute size-5 text-white transition-opacity duration-300 ${
                  loading ? "animate-spin opacity-100 delay-150 motion-reduce:animate-none" : "opacity-0"
                }`}
              />
            </button>
          </form>

          {result ? (
            <p
              role="status"
              className={`mt-5 max-w-xl text-sm leading-relaxed ${result.ok ? "text-black/70" : "text-black/55"}`}
            >
              {result.message}
            </p>
          ) : null}

          <p
            className={`${archivoNarrow.className} mt-4 text-[12px] leading-relaxed tracking-[0.08em] text-black/40 dark:text-white/40 uppercase`}
          >
            Your check data is encrypted and deleted within 10 days unless you ask us to keep it.
            Our service providers may process submitted addresses under their own retention policies.
          </p>
            </div>

            <div className="w-full max-w-md lg:-mb-8 lg:w-[420px] lg:shrink-0">
              <ResultCard data={apiData} email={submittedEmail} error={apiError} loading={loading} />
            </div>
          </div>

          {/* Horizontal dotted line below the block, full section width, intersecting the verticals */}
          <div
            aria-hidden
            className="relative -ml-10 mt-8 h-px w-screen sm:-ml-16 md:-ml-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, var(--dot-line) 0px, var(--dot-line) 2px, transparent 2px, transparent 8px)",
            }}
          />
        </div>

      </div>
    </section>
  );
}
