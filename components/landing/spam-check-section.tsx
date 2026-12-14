"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Component as AiLoader } from "@/components/ui/ai-loader";

function randomHex(length: number) {
  let state = 42;
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state;
  };
  return Array.from({ length }, () => "0123456789abcdef"[next() % 16]).join("");
}

const PROVIDERS = [
  { src: "/logos/mail/yahoo.svg", label: "Yahoo" },
  { src: "/logos/mail/gmail.svg", label: "Gmail" },
  { src: "/logos/mail/microsoftoutlook.svg", label: "Outlook" },
  { src: "/logos/mail/protonmail.svg", label: "Proton" },
  { src: "/logos/mail/aol.svg", label: "AOL" },
  { src: "/logos/mail/zoho.svg", label: "Zoho Mail" },
  { src: "/logos/mail/webde.svg", label: "Web.de" },
  { src: "/logos/mail/gmx.svg", label: "GMX" },
] as const;

export function SpamCheckSection() {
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
    <section
      id="spam-check"
      aria-label="Free spam checker"
      className="relative isolate scroll-mt-10 overflow-hidden bg-[#05070D] "
    >
      <div className="relative mx-auto w-full max-w-[1860px] px-5 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24 ">
        <div
          data-reveal
          className="relative -mx-5 px-8 pt-8 pb-24 text-left sm:-mx-8 sm:px-10 sm:pt-10 sm:pb-30 md:-mx-10 "
        >
          {/* Solid brand blue clipped inside the inner dotted frame */}
          <div aria-hidden className="absolute inset-6 rounded-[18px] bg-[#0052FF]" />
          <div className="relative z-10 pl-2">
          <h2 className="pt-4 font-[family-name:var(--font-manrope)] text-[26px] font-medium tracking-tight text-white sm:pt-0 sm:text-4xl">
            Need a quick spam check?
          </h2>
          <div className="mt-4">
            <p className="text-sm text-white">Your Emails Are Tested On:</p>
            <ul className="mt-2 flex flex-nowrap items-center gap-x-3">
              {PROVIDERS.map((provider) => (
                <li key={provider.src} className="flex items-center">
                  <Image
                    src={provider.src}
                    alt={provider.label}
                    width={16}
                    height={16}
                    unoptimized
                    className="size-4 object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={onCheck}
            className="mt-10 flex flex-wrap items-stretch gap-3"
          >
            {/* Email address */}
            <div className="flex h-9 min-w-[220px] items-center bg-white">
              <span className="min-w-0 flex-1 truncate px-4 font-[family-name:var(--font-overused-grotesk)] text-[15px] font-normal tracking-tight text-black">
                {testEmail}
              </span>

              <button
                type="button"
                onClick={onCopy}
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

            {/* Main CTA - same design as the platform Learn more button */}
            <button
              type="submit"
              className="group inline-flex h-9 items-center justify-center gap-1.5 bg-white px-4 font-[family-name:var(--font-overused-grotesk)] text-[15px] font-normal tracking-tight text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF]"
            >
              Check Status
              <ArrowUpRight
                className="size-5 text-[#0052ff] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </button>
          </form>

          {checked && (
            <p role="status" className="mt-4 text-sm leading-relaxed text-white/60">
              Send a test email to{" "}
              <span className="font-mono text-white">{testEmail}</span> from
              your sending address — demo only, results are not generated yet.
            </p>
          )}

          </div>

          {/* Dashed frame lines (outer + inner), aligned flush at card edges */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 text-white/20"
          >
            {["top-0", "top-6", "bottom-6", "bottom-0"].map((pos) => (
              <span
                key={pos}
                className={`absolute inset-x-0 h-px ${pos}`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)",
                }}
              />
            ))}
            {["left-0", "left-6", "right-6", "right-0"].map((pos) => (
              <span
                key={pos}
                className={`absolute inset-y-0 w-px ${pos}`}
                style={{
                 
backgroundImage: `repeating-linear-gradient(to right, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)`,

                }}
              />
            ))}
          </div>
        </div>
      </div>
      {checking ? <AiLoader text="Checking" /> : null}
    </section>
  );
}