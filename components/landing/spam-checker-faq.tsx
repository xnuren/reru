"use client";

import { useState } from "react";
import { Archivo_Narrow } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const FAQS = [
  {
    q: "How does the spam checker work?",
    a: "Copy the private reru.io address from the checker and send one email to it — from the same tool and settings you plan to use for your campaign. We inspect the delivered message (authentication, content, links, and sending reputation), score it out of 10, and list the issues worth fixing in priority order.",
  },
  {
    q: "Is the test free, and do I need an account?",
    a: "Yes — one email, no account. The private address is generated for your test alone, stays active for one hour, and is ready for one email.",
  },
  {
    q: "What do Inbox, Tabs, Spam, and Missing mean?",
    a: "Inbox means the email landed in the primary inbox. Tabs means it was delivered but filed under a secondary tab, like Promotions at Gmail. Spam means it was filtered into the spam folder. Missing means it was not delivered at all — usually a reputation or authentication hard stop.",
  },
  {
    q: "Does a good score guarantee inbox placement?",
    a: "No. The score grades your setup on the delivered message — a perfect score is a clean setup, not a guarantee. Reputation and engagement still decide final placement at Gmail, Outlook, and Yahoo, so re-test before big sends.",
  },
  {
    q: "How long is the test address valid?",
    a: "One hour, for one email. If it expires before you send, generate a fresh address and run the test again.",
  },
  {
    q: "What happens to the email I send?",
    a: "Send only content you can share — the message is analyzed as it arrives to produce your report. Test the real thing: same tool, same settings, same template as the campaign it stands in for.",
  },
] as const;

/**
 * Checker-specific FAQ — the home FAQ shell (sticky left intro, sharp
 * accordion rows with the plus-to-minus morph toggle) with spam-check
 * questions drawn from the page's own copy. No Ask-AI pill.
 */
export function SpamCheckerFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-10 bg-white dark:bg-[#05070D]">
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

      <div data-reveal className="mx-auto w-full max-w-[1860px] px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-36">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <h2 className="ml-6 font-[family-name:var(--font-manrope)] text-5xl font-medium tracking-tight text-black sm:text-6xl dark:text-white">
            FAQ
          </h2>
          <div className="mr-6 flex items-center gap-3 pt-3">
            <span className="text-sm font-normal text-black dark:text-white">Got more questions?</span>
            <a
              href="mailto:hello@reru.io"
              className="group inline-flex h-7 items-center justify-center gap-1.5 bg-black px-2.5 font-[family-name:var(--font-overused-grotesk)] text-[13px] font-normal tracking-tight text-white transition-colors hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90"
            >
              Reach us
              <ArrowUpRight
                className="size-4 text-[#7aa5ff] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#0052FF]"
                aria-hidden
              />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="ml-6 self-start lg:sticky lg:top-24">
            <p className="max-w-sm font-[family-name:var(--font-manrope)] text-xl font-medium leading-snug tracking-tight text-black dark:text-white">
              Still deciding?
            </p>
            <p
              className={`${archivoNarrow.className} mt-3 max-w-md text-sm leading-relaxed tracking-[0.02em] text-black/55 uppercase dark:text-white/55`}
            >
              Run the free test first — one email, a score out of 10, and the fixes in priority
              order.
            </p>
          </div>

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
                      ? "group relative overflow-hidden bg-[#0052FF]/[0.06] dark:bg-white/[0.03]"
                      : "group relative overflow-hidden bg-[#FAFAFA] dark:bg-[#0D0F14]"
                  }
                >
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
