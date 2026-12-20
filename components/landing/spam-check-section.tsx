"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Archivo_Narrow } from "next/font/google";
import { Component as AiLoader } from "@/components/ui/ai-loader";
import { SectionVerticals } from "@/components/landing/section-verticals";
import { useDarkTheme } from "@/lib/use-dark-theme";
const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
/** Faint pixel blocks scattered through the panel gradient (skyline along the
 *  bottom glow, sparse clusters above) — [x, y, w, h, opacity] in a 1525x348 viewBox. */
const BLOCKS: Array<[number, number, number, number, number]> = [
  [90, 300, 58, 48, 0.1], [165, 272, 58, 76, 0.08], [240, 318, 58, 30, 0.12], [330, 258, 58, 90, 0.07],
  [470, 296, 58, 52, 0.11], [560, 280, 58, 68, 0.08], [680, 306, 58, 42, 0.12], [790, 264, 58, 84, 0.07],
  [900, 292, 58, 56, 0.1], [1015, 276, 58, 72, 0.08], [1130, 310, 58, 38, 0.12], [1245, 268, 58, 80, 0.07],
  [1360, 298, 58, 50, 0.1], [1450, 282, 58, 66, 0.08],
  [300, 36, 28, 28, 0.1], [330, 36, 28, 28, 0.06], [315, 66, 28, 28, 0.08],
  [1255, 52, 26, 26, 0.09], [1255, 82, 26, 26, 0.06], [1255, 112, 26, 26, 0.08],
  [210, 150, 28, 28, 0.07], [238, 150, 28, 28, 0.05], [224, 178, 28, 28, 0.06],
  [1180, 150, 28, 28, 0.06], [1208, 178, 28, 28, 0.08],
  [760, 60, 26, 26, 0.06], [1010, 120, 26, 26, 0.05],
  [150, 210, 30, 30, 0.07], [180, 240, 30, 30, 0.09], [1330, 200, 30, 30, 0.07], [1360, 230, 30, 30, 0.09],
];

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
  const dark = useDarkTheme();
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
      aria-label="Spam checker demo"
      className="relative isolate scroll-mt-10 overflow-hidden bg-white dark:bg-[#05070D] "
    >

      <div className="relative mx-auto w-full max-w-[calc(100%-2.5rem)] px-5 py-16 sm:max-w-[calc(100%-4rem)] sm:px-8 sm:py-20 md:max-w-[calc(100%-5rem)] md:px-10 md:py-24 ">
        <SectionVerticals />
        <div
          data-reveal
          className="relative -mx-5 px-8 pt-8 pb-24 text-left sm:-mx-8 sm:px-10 sm:pt-10 sm:pb-30 md:-mx-10 "
        >
          {/* White-to-blue gradient clipped inside the inner dotted frame:
              fades from white at the top (blending into the page) through
              pale blue into brand blue glowing at the bottom edge */}
          <div
            aria-hidden
            className="absolute inset-6 overflow-hidden rounded-[18px] bg-[#0052FF]"
            style={{
              backgroundImage: dark
                ? "linear-gradient(180deg, #000000 0%, #05070D 30%, #03152E 52%, #00349e 72%, #0052FF 88%, #7aa5ff 100%)"
                : "linear-gradient(180deg, #ffffff 0%, #ffffff 12%, #eaf1ff 30%, #c9dcff 48%, #7aa5ff 68%, #2e72ff 84%, #0052ff 100%)",
            }}
          >
            <svg
              viewBox="0 0 1525 348"
              preserveAspectRatio="xMidYMid slice"
              className="spam-blocks-pixel-in absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {BLOCKS.map(([x, y, w, h, o], i) => (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill="#7aa5ff"
                  fillOpacity={Math.min(o * 2.2, 0.28)}
                />
              ))}
            </svg>
          </div>

          <div className="relative z-10 pl-2">
          <h2 className="pt-4 font-[family-name:var(--font-manrope)] text-[26px] font-medium tracking-tight text-black dark:text-white sm:pt-0 sm:text-4xl">
            Test where your emails land
          </h2>
          <div className="mt-4">
            <p className={`${archivoNarrow.className} text-sm text-black/70 dark:text-white/70 uppercase`}>We test with these mail apps:</p>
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
            <div className="flex h-12 min-w-[220px] items-center bg-white">
              <span className="min-w-0 flex-1 truncate px-4 font-[family-name:var(--font-overused-grotesk)] text-lg font-normal tracking-tight text-black">
                {testEmail}
              </span>

              <button
                type="button"
                onClick={onCopy}
                className="flex h-full shrink-0 items-center gap-2 bg-black px-4 font-[family-name:var(--font-overused-grotesk)] text-sm text-white transition-colors hover:bg-[#0052FF] dark:bg-[#0052FF] dark:hover:bg-[#0047db] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF]"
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
              className="group inline-flex h-12 items-center justify-center gap-1.5 bg-white px-4 font-[family-name:var(--font-overused-grotesk)] text-lg font-normal tracking-tight text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF]"
            >
              Start test
              <ArrowUpRight
                className="size-5 text-[#0052ff] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </button>
          </form>

          {checked && (
            <p role="status" className="mt-4 text-sm leading-relaxed text-white/80">
              Please send a test email to{" "}
              <span className="font-mono text-white">{testEmail}</span> from your
              sending address. This demo doesn&apos;t show results yet.
            </p>
          )}

          </div>

          {/* Dashed frame lines (outer + inner), aligned flush at card edges.
              Outer lines sit on the white page; inner lines sit on the
              white-to-blue panel — black dashes read on both ends. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 text-black/20 dark:text-white/20">
            {["top-0", "bottom-0"].map((pos) => (
              <span
                key={pos}
                className={`absolute inset-x-0 h-px ${pos}`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)",
                }}
              />
            ))}
            {["left-0", "right-0"].map((pos) => (
              <span
                key={pos}
                className={`absolute inset-y-0 w-px ${pos}`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)",
                }}
              />
            ))}
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-0 text-black/20 dark:text-white/20">
            {["top-6", "bottom-6"].map((pos) => (
              <span
                key={pos}
                className={`absolute inset-x-0 h-px ${pos}`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)",
                }}
              />
            ))}
            {["left-6", "right-6"].map((pos) => (
              <span
                key={pos}
                className={`absolute inset-y-0 w-px ${pos}`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)",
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
