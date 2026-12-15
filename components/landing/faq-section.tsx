"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Archivo_Narrow } from "next/font/google";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const FAQS = [
  {
    q: "Are email validations accurate?",
    a: "Yes — validated emails are accurate, meaning mail sent to them will not bounce. In some cases an email may still bounce if your sending domain is blacklisted, so check your domain against Spamhaus and other blocklists before you start sending.",
  },
  {
    q: "How fast is the email validator?",
    a: "It depends on your list size — validation is built for speed, and most checks finish quickly. As an estimate, 10,000 emails take around 3 minutes.",
  },
  {
    q: "Is there any extra cost for the API?",
    a: "No — the API is free, with no extra cost. Please note it is only enabled after you purchase any credits; on free credits, the API is unavailable.",
  },
  {
    q: "Is my email list safe?",
    a: "Yes. We do not store any information from your list after the check is completed.",
  },
  {
    q: "Is the spam test accurate?",
    a: "The spam test confirms where your email landed in the test inboxes. Landing in the inbox there does not guarantee it will land in the inbox for every recipient, so we recommend running a check before any production send.",
  },
  {
    q: "Why is warmup required for new senders?",
    a: "A sudden burst of traffic can trigger spam filters and cause mail to land in spam or be rejected. Email providers recommend ramping up gradually — and warmup also helps keep your bounce rate and spam report rate under control.",
  },
] as const;

const AI_LOGOS = [
  { src: "/logos/ai/openai.svg", alt: "OpenAI" },
  { src: "/logos/ai/claude.svg", alt: "Claude" },
  { src: "/logos/ai/gemini.svg", alt: "Gemini" },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [asked, setAsked] = useState(false);

  const onAsk = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAsked(true);
  };

  return (
    <section id="faq" className="relative scroll-mt-10 bg-[#05070D]">
      {/* Paired vertical dotted borders at the content edges, fading in at the
          top (from the verify section above) and out at the bottom (into the footer) */}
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
                "repeating-linear-gradient(to bottom, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 2px, transparent 2px, transparent 8px)",
            }}
          />
        ))}
      </div>
      <div data-reveal className="mx-auto w-full max-w-[1860px] px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-36">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <h2 className="ml-6 font-[family-name:var(--font-manrope)] text-5xl font-medium tracking-tight text-white sm:text-6xl">
            FAQ
          </h2>
          <div className="mr-6 flex items-center gap-3 pt-3">
            <span className="text-sm font-normal text-white">Got more questions?</span>
            <a
              href="mailto:hello@reru.io"
              className="group inline-flex h-7 items-center justify-center gap-1.5 bg-white px-2.5 font-[family-name:var(--font-overused-grotesk)] text-[13px] font-normal tracking-tight text-black"
            >
              Reach us
              <ArrowUpRight
                className="size-4 text-[#0052ff] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          {/* Left: Ask AI pill */}
          <div className="self-start lg:sticky lg:top-24">
            <form onSubmit={onAsk} className="ml-6 flex max-w-md items-stretch gap-1.5">
              <button
                type="submit"
                className="flex h-9 min-w-0 flex-1 items-center gap-2.5 bg-white px-3 text-left"
              >
                <span className="flex shrink-0 items-center gap-1.5" aria-hidden>
                  {AI_LOGOS.map((logo) => (
                    <Image
                      key={logo.src}
                      src={logo.src}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px]"
                    />
                  ))}
                </span>
                <span
                  className={`min-w-0 flex-1 truncate ${archivoNarrow.className} text-[15px] uppercase text-[#000000]`}
                >
                  Ask AI about reru.io
                </span>
              </button>
              <button
                type="submit"
                aria-label="Ask AI about reru"
                className="flex size-9 shrink-0 items-center justify-center bg-[#0052ff] text-white"
              >
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </form>
            {asked ? (
              <p role="status" className="mt-3 max-w-md text-sm leading-relaxed text-white/45">
                AI answers are a demo for now — in the meantime, chat with us by email and we will
                reply within a day.
              </p>
            ) : null}
          </div>

          {/* Right: sharp-cornered question rows with animated open/close */}
          <div className="mr-6 space-y-1">
            {FAQS.map((faq, index) => {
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
                      ? "group relative overflow-hidden bg-white/[0.03]"
                      : "group relative overflow-hidden bg-[#171717]"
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
                      <span className="shrink-0 font-mono text-[10px] leading-none text-white/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 text-[15px] font-medium tracking-tight transition-colors ${
                          open ? "text-white" : "text-white/85"
                        }`}
                      >
                        {faq.q}
                      </span>
                      <span
                        aria-hidden
                        className="relative flex size-6 shrink-0 items-center justify-center text-white"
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
                        <p className="max-w-xl pb-6 pl-11 text-sm leading-relaxed text-white/55">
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
