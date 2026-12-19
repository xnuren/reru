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
    "Send one test email and see where it lands: inbox, spam, or missing across eight inbox providers, before your campaign does.",
};

const COLUMNS = [
  {
    title: "Test the real email",
    body: "Same tool, same settings, same template — the report only counts if the test leaves your system like the campaign will.",
  },
  {
    title: "Read every signal",
    body: "Authentication, wording, links, images, and reputation — scored on the delivered message, with fixes in priority order.",
  },
  {
    title: "Fix, then re-test",
    body: "Work the flagged issues first, send again to the private address, and confirm the verdict moved before production mail.",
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
                      One email shows how filters read it — authentication, content, links, and
                      reputation — before your campaign does.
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
                      Email → Score → Verdict
                    </p>
                    <p className="sr-only">
                      Flow diagram: your email is scored, then read provider by provider.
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
              <FaqSection />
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
