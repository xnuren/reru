"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Archivo_Narrow } from "next/font/google";
import { PROVIDERS } from "@/components/landing/spam-checker/data";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const EYEBROW = `${archivoNarrow.className} text-[11px] font-medium tracking-[0.18em] uppercase text-[#0052FF] dark:text-[#7AA5FF]`;
const LABEL = `${archivoNarrow.className} text-[11px] font-medium tracking-[0.16em] uppercase text-black/55 dark:text-white/55`;

function randomHex(length: number) {
  let state = 42;
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state;
  };
  return Array.from({ length }, () => "0123456789abcdef"[next() % 16]).join("");
}

const PROVIDER_ICONS: Record<string, string> = {
  Gmail: "/logos/mail/gmail.svg",
  Outlook: "/logos/mail/microsoftoutlook.svg",
  Yahoo: "/logos/mail/yahoo.svg",
  Proton: "/logos/mail/protonmail.svg",
  AOL: "/logos/mail/aol.svg",
  Zoho: "/logos/mail/zoho.svg",
  "Web.de": "/logos/mail/webde.svg",
  GMX: "/logos/mail/gmx.svg",
};

const LEGEND = [
  { label: "Inbox", swatch: "bg-[#0052FF]" },
  { label: "Spam", swatch: "bg-black dark:bg-white" },
  { label: "Missing", swatch: "bg-black/25 dark:bg-white/25" },
] as const;

/**
 * Checker input + placement board: a generated private test address
 * (seeded, hydration-safe) with copy feedback, a segmented Check Status
 * action, and the per-provider board. Honest demo note on check —
 * live placement results are not generated yet.
 */
export function SpamCheckerTool() {
  const [testEmail] = useState(() => `ft-${randomHex(8)}-${randomHex(8)}@reru.io`);
  const [copied, setCopied] = useState(false);
  const [checked, setChecked] = useState(false);
  const [checking, setChecking] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(testEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const onCheck = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChecked(false);
    setChecking(true);
    window.setTimeout(() => {
      setChecking(false);
      setChecked(true);
    }, 1800);
  };

  return (
    <div className="bg-[#EAF1FF] p-6 dark:bg-[#0D1526] sm:p-10">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
        {/* Checker input */}
        <div>
          <p className={EYEBROW}>Run a free test</p>
          <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-medium leading-[1.08] tracking-tight text-black sm:text-4xl dark:text-white">
            Send to the private address.
          </h2>
          <p
            className={`${archivoNarrow.className} mt-4 max-w-md text-sm leading-relaxed tracking-[0.02em] text-black/55 uppercase dark:text-white/55`}
          >
            Send one email from your own tool and settings, then check status below.
          </p>

          <form onSubmit={onCheck} className="mt-8">
            <label htmlFor="checker-test-address" className={LABEL}>
              Your private test address
            </label>
            <div className="mt-2.5 flex h-12 items-stretch border border-black/15 bg-white dark:border-white/20">
              <input
                id="checker-test-address"
                type="text"
                readOnly
                value={testEmail}
                className="min-w-0 flex-1 truncate bg-transparent px-4 font-[family-name:var(--font-overused-grotesk)] text-lg font-normal tracking-tight text-black outline-none"
              />
              <button
                type="button"
                onClick={onCopy}
                className="flex shrink-0 items-center gap-2 bg-black px-4 font-[family-name:var(--font-overused-grotesk)] text-sm text-white transition-colors hover:bg-[#0052FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF]"
              >
                {copied ? (
                  <Check className="size-4" strokeWidth={1.5} aria-hidden />
                ) : (
                  <Copy className="size-4" strokeWidth={1.5} aria-hidden />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <button
              type="submit"
              disabled={checking}
              className="group mt-4 inline-flex h-12 items-stretch gap-[3px] font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] disabled:cursor-wait"
            >
              <span className="inline-flex items-center bg-black px-4 text-white transition-colors group-hover:bg-black/85 dark:bg-white dark:text-black dark:group-hover:bg-white/90">
                {checking ? "Checking…" : "Check Status"}
              </span>
              <span
                aria-hidden
                className="inline-flex w-12 items-center justify-center bg-[#0052FF] text-white transition-colors group-hover:bg-[#0047db]"
              >
                <ArrowUpRight className="size-5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </form>

          {checking ? (
            <p role="status" className="mt-4 text-sm leading-relaxed text-black/60 dark:text-white/60">
              Checking across providers…
            </p>
          ) : null}
          {checked && !checking ? (
            <p role="status" className="mt-4 text-sm leading-relaxed text-black/60 dark:text-white/60">
              Send a test email to{" "}
              <span className="font-mono text-black dark:text-white">{testEmail}</span> from your
              sending address — demo only, results are not generated yet.
            </p>
          ) : null}
        </div>

        {/* Placement board */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-[family-name:var(--font-manrope)] text-xl font-medium tracking-tight text-black dark:text-white">
              Placement by provider
            </h3>
            <ul aria-label="Verdict legend" className="flex items-center gap-4">
              {LEGEND.map((item) => (
                <li key={item.label} className="flex items-center gap-1.5">
                  <span aria-hidden className={`size-2.5 shrink-0 ${item.swatch}`} />
                  <span className={LABEL}>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul aria-label="Inbox placement by provider" className="mt-5">
            {PROVIDERS.map((name, i) => (
              <li
                key={name}
                className={`flex items-center justify-between py-3 ${i > 0 ? "border-t border-dotted border-black/20 dark:border-white/20" : ""}`}
              >
                <span className="flex items-center gap-2.5">
                  <Image
                    src={PROVIDER_ICONS[name]}
                    alt=""
                    width={16}
                    height={16}
                    unoptimized
                    className="size-4 object-contain"
                  />
                  <span className="font-[family-name:var(--font-manrope)] text-base font-medium tracking-tight text-black dark:text-white">
                    {name}
                  </span>
                </span>
                <span className={LABEL}>{checking ? "Checking…" : checked ? "Demo" : "Ready to test"}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
