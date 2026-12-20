import type { Metadata } from "next";
import { Archivo_Narrow } from "next/font/google";
import { SiteHeader } from "@/components/landing/site-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { SectionVerticals } from "@/components/landing/section-verticals";
import { CheckerHero } from "@/components/landing/checker-hero";
import { SpamCheckSection } from "@/components/landing/spam-check-section";
import { CheckerBento } from "@/components/landing/checker-bento";
import { StrategyRiskReturn } from "@/components/landing/checker-flow-scene";
import { FaqSection } from "@/components/landing/faq-section";
import Footer01 from "@/components/ui/footer-01";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Spam Checker — reru.io",
  description:
    "Send one test email and see where it lands — inbox, spam, or missing — across eight mail apps, before you send for real.",
};

const COLUMNS = [
  {
    title: "Send a real test",
    body: "Use the same email you plan to send. The result only helps if the test goes out just like the real one.",
  },
  {
    title: "See what's flagged",
    body: "We check that your email is really from you, plus your words, links, and pictures — and show you what to fix first.",
  },
  {
    title: "Fix it, test again",
    body: "Fix the flagged items, send the test once more, and make sure it looks good before you send to everyone.",
  },
] as const;

const CHECKER_FAQS = [
  {
    q: "How does the spam checker work?",
    a: "You send one test email from your own address, just like a real send. We then show where it lands — inbox, spam, or missing — in each of the eight mail apps we test.",
  },
  {
    q: "How accurate is the test?",
    a: "A result only describes the mail app accounts we tested at that moment, so it cannot promise placement for every recipient. Right now the demo walks you through sending a test email but does not show results yet.",
  },
  {
    q: "Which mail apps do you test?",
    a: "Gmail, Outlook, Yahoo, Proton, AOL, Zoho Mail, Web.de, and GMX — eight in all.",
  },
  {
    q: "What should I do if my email lands in spam?",
    a: "Fix the flagged items first — for example, how your email is signed, its words, links, or pictures. Then clean your list, warm up your sending address if needed, and test again before your real send.",
  },
  {
    q: "How much does it cost?",
    a: "One credit per placement test, at $1 per credit. There is no fixed plan, credits never expire, and you only pay for the tests you run.",
  },
  {
    q: "Does a good result guarantee inbox placement?",
    a: "No. Providers change their filtering all the time, and a test can only speak for the accounts tested. Use it as a guide before a real send, not as a promise.",
  },
] as const;

/** Horizontal dotted rule used between sections (2px dots, 8px pitch). */
const DOTTED_RULE_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
} as const;

export default function CheckerPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <CheckerHero />
        <div className="relative bg-white dark:bg-[#05070D]">
          <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
            <SpamCheckSection />
            <div className="relative mx-auto w-full max-w-[1860px] px-5 sm:px-8 md:px-10">
              <div className="relative">
                <SectionVerticals />

                {/* How it works — Subframe-style 2x2 oversized numerals */}
                <section
                  id="how"
                  aria-label="How the spam checker works"
                  className="relative -mx-5 scroll-mt-10 px-11 py-16 sm:-mx-8 sm:px-14 sm:py-20 md:-mx-10 md:px-16 md:py-24"
                >
                  <div data-reveal className="relative z-10 -mb-16">
                    <h2 className="font-[family-name:var(--font-manrope)] text-4xl leading-[1.06] font-medium tracking-tight text-black sm:text-5xl lg:text-6xl dark:text-white">
                      Why test before
                      <br />
                      you send?
                    </h2>
                    <p
                      className={`${archivoNarrow.className} mt-5 max-w-xl text-base leading-relaxed tracking-[0.02em] text-black/60 uppercase sm:text-lg dark:text-white/60`}
                    >
                      One test email shows how mail apps read yours — who sent it, what it
                      says, and what&apos;s in it — before you send it for real.
                    </p>
                  </div>

                  <div
                    data-reveal
                    className="relative mt-12 h-[240px] sm:mt-16 lg:h-[500px]"
                  >
                    <StrategyRiskReturn />
                    <p
                      aria-hidden
                      className={`${archivoNarrow.className} pointer-events-none absolute bottom-5 left-5 text-[11px] font-medium tracking-[0.22em] text-black/50 uppercase`}
                    >
                      Email → Check → Result
                    </p>
                    <p className="sr-only">
                      How it works: we check your email, then show where it lands in each mail app.
                    </p>
                  </div>

                  <ol
                    data-reveal
                    className="mt-12 grid gap-10 sm:mt-16 sm:grid-cols-3 sm:gap-8"
                  >
                    {COLUMNS.map((col, i) => (
                      <li key={col.title}>
                        <span className="font-mono text-[11px] text-black/40 dark:text-white/40">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-2xl font-medium tracking-tight text-black dark:text-white">
                          {col.title}
                        </h3>
                        <p
                          className={`${archivoNarrow.className} mt-2.5 text-[15px] leading-relaxed tracking-[0.02em] text-black/60 uppercase dark:text-white/60`}
                        >
                          {col.body}
                        </p>
                      </li>
                    ))}
                  </ol>
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px"
                    style={DOTTED_RULE_STYLE}
                  />
                </section>

                {/* Informational bento — blue bands, provider icons, colour patches, fix-it CTA */}
                <CheckerBento />
              </div>
            </div>

            {/* FAQ — same design as the home page FAQ */}
            <div className="relative">
              <FaqSection faqs={CHECKER_FAQS} />
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px"
                style={DOTTED_RULE_STYLE}
              />
            </div>
          </div>
        </div>
      </main>
      <div className="relative bg-white dark:bg-[#05070D]">
        <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
          <Footer01 />
        </div>
      </div>
      <ScrollReveal />
    </div>
  );
}
