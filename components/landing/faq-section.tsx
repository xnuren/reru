"use client";

import { useState } from "react";
import Image from "next/image";
import { Archivo_Narrow } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const FAQS = [
  {
    q: "How accurate is email validation?",
    a: "Email validation checks signals such as address syntax and mail-server records. Results can change, and no check can guarantee delivery or prevent every bounce.",
  },
  {
    q: "How fast is the email validator?",
    a: "Check time depends on list size and mail-server response times. As a guide, validating 10,000 addresses takes about 3 minutes.",
  },
  {
    q: "Does the API cost extra?",
    a: "There is no separate API fee. API checks use your validation credits, and API access requires a paid credit balance.",
  },
  {
    q: "How accurate is the spam test?",
    a: "The checker demo currently shows how to send a test message; it does not generate placement results yet. A future test result would only describe the provider accounts tested and could not guarantee placement for every recipient.",
  },
  // DISABLED: warmup FAQ — commented out while warmup is off.
  // {
  //   q: "Why do new senders need warmup?",
  //   a: "A sudden increase in sending can lead to more spam placement or rejected mail. Gradually increasing volume gives providers time to observe your sending patterns, but warmup cannot guarantee inbox placement.",
  // },
] as const;

/** Prefilled prompt sent to external AI chats — references this site and what it does. */
const AI_PROMPT =
  // DISABLED: "domain warmup" removed from the prompt while warmup is off.
  // "Please visit https://reru.io and briefly explain what Reru offers — email validation, domain warmup, and spam checking — including ..."
  "Please visit https://reru.io and briefly explain what Reru offers — email validation and spam checking — including how its pay-as-you-go credit pricing works. Is it good value, and is it suitable for everyone, from solo senders to growing businesses and large teams? Please share your honest assessment.";

type AiService = { label: string; src: string; href: string };

const AI_SERVICES: AiService[] = [
  { label: "ChatGPT", src: "/logos/ai/openai.svg", href: `https://chatgpt.com/?q=${encodeURIComponent(AI_PROMPT)}` },
  { label: "Claude", src: "/logos/ai/claude.svg", href: `https://claude.ai/new?q=${encodeURIComponent(AI_PROMPT)}` },
  { label: "Gemini", src: "/logos/ai/gemini.svg", href: `https://gemini.google.com/app?q=${encodeURIComponent(AI_PROMPT)}` },
];

type Faq = { q: string; a: string };

export function FaqSection({
  faqs = FAQS,
  showVerticals = true,
}: {
  faqs?: readonly Faq[];
  /** Set false when the host page draws full-height verticals itself (e.g. /pricing). */
  showVerticals?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative scroll-mt-10 bg-white dark:bg-[#05070D]">
      {/* Paired vertical dotted borders at the content edges, fading in at the
          top (from the verify section above) and out at the bottom (into the footer) */}
      {showVerticals ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 [mask-image:linear-gradient(to_bottom,transparent_0%,black_35%,black_78%,transparent_100%)]"
        >
          {[
            "left-5 sm:left-8 md:left-10",
            "left-11 sm:left-14 md:left-16",
            "right-5 sm:right-8 md:right-10",
            "right-11 sm:right-14 md:right-16",
          ].map((pos) => (
            <span
              key={pos}
              className={`absolute inset-y-0 ${pos} w-px`}
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, var(--dot-line) 0px, var(--dot-line) 2px, transparent 2px, transparent 8px)",
              }}
            />
          ))}
        </div>
      ) : null}
      <div data-reveal className="mx-auto w-full max-w-[1860px] px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-36">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <h2 className="ml-6 font-[family-name:var(--font-manrope)] text-5xl font-medium tracking-tight text-black dark:text-white sm:text-6xl">
            FAQ
          </h2>
          <div className="mr-6 flex items-center gap-3 pt-3">
            <span className="text-sm font-normal text-black dark:text-white">Still have questions?</span>
            <a
              href="mailto:hello@reru.io"
              className="group inline-flex h-7 items-center justify-center gap-1.5 bg-black px-2.5 font-[family-name:var(--font-overused-grotesk)] text-[13px] font-normal tracking-tight text-white transition-colors hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90"
            >
              Contact us
              <ArrowUpRight
                className="size-4 text-[#7aa5ff] dark:text-[#0052FF] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          {/* Left: Ask AI pill — each icon opens that AI directly, no popup */}
          <div className="self-start lg:sticky lg:top-24">
            <div className="ml-6 flex h-9 max-w-md items-center gap-2.5 bg-[#F4F4F5] px-3 dark:bg-white">
              <span className="flex shrink-0 items-center gap-1.5">
                {AI_SERVICES.map((service) => (
                  <a
                    key={service.label}
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ask ${service.label} about reru.io`}
                    className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF]"
                  >
                    <Image
                      src={service.src}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px]"
                    />
                  </a>
                ))}
              </span>
              <span
                className={`min-w-0 flex-1 truncate ${archivoNarrow.className} text-[15px] uppercase text-[#000000]`}
              >
                Ask AI about reru.io
              </span>
            </div>
          </div>

          {/* Right: sharp-cornered question rows with animated open/close */}
          <div className="mr-6 space-y-1">
            {faqs.map((faq, index) => {
              const open = openIndex === index;
              return (
                <div
                  key={faq.q}
                  onPointerMove={(event) => {
                    const row = event.currentTarget;
                    const box = row.getBoundingClientRect();
                    row.style.setProperty("--mx", `${event.clientX - box.left}px`);
                    row.style.setProperty("--my", `${event.clientY - box.top}px`);
                  }}
                  className={
                    open
                      ? "group relative overflow-hidden bg-[#0052FF]/[0.06] dark:bg-white/[0.03]"
                      : "group relative overflow-hidden bg-[#FAFAFA] dark:bg-[#0D0F14]"
                  }
                >
                  {/* Pointer-tracking blurred glow, same as the solutions bento cards */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(10rem_circle_at_var(--mx,30%)_var(--my,20%),rgba(0,82,255,0.16),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative px-4 sm:px-6">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full items-center gap-4 py-4 text-left"
                    >
                      <span className="shrink-0 font-mono text-[10px] leading-none text-black/60 dark:text-white/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 text-[15px] font-medium tracking-tight transition-colors ${
                          open ? "text-black dark:text-white" : "text-black/85 dark:text-white/85"
                        }`}
                      >
                        {faq.q}
                      </span>
                      <span
                        aria-hidden
                        className="relative flex size-6 shrink-0 items-center justify-center text-black dark:text-white"
                      >
                        {/* Horizontal bar stays; vertical bar collapses to morph + into − */}
                        <span className="absolute h-[1.25px] w-4 bg-current" />
                        <span
                          className={`absolute h-4 w-[1.25px] bg-current transition-transform duration-300 ease-out ${
                            open ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      aria-hidden={!open}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-xl pb-6 pl-11 text-sm leading-relaxed text-black/55 dark:text-white/55">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
