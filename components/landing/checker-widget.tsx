"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

function randomHex(length: number) {
  let state = 42;
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state;
  };
  return Array.from({ length }, () => "0123456789abcdef"[next() % 16]).join("");
}

/**
 * Checker hero widget — flat version of the home spam-check widget:
 * generated test address with a black Copy segment and a segmented
 * Check Status action. Honest demo note on check. (Provider icons
 * live in the hero wall medallion, see checker-hero-wall.tsx.)
 */
export function CheckerWidget() {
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
    <div className="mt-10 max-w-3xl">
      <form onSubmit={onCheck} className="flex flex-wrap items-stretch gap-3">
        <div className="flex h-12 min-w-[min(100%,280px)] max-w-xl flex-1 items-center border border-black/15 bg-white dark:border-white/20">
          <span className="min-w-0 flex-1 truncate px-4 font-[family-name:var(--font-overused-grotesk)] text-lg font-normal tracking-tight text-black">
            {testEmail}
          </span>
          <button
            type="button"
            onClick={onCopy}
            aria-label={copied ? "Copied" : "Copy test address"}
            className="flex h-full shrink-0 items-center gap-2 bg-black px-4 font-[family-name:var(--font-overused-grotesk)] text-sm text-white transition-colors hover:bg-[#0052FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF]"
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
          className="group inline-flex h-12 items-stretch gap-[3px] font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] disabled:cursor-wait"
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
  );
}
