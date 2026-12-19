import { Archivo_Narrow, Inter } from "next/font/google";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { SectionVerticals } from "@/components/landing/section-verticals";
import Footer01 from "@/components/ui/footer-01";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export type LegalSection = {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

export type LegalPageData = {
  pageClassName?: string;
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: readonly LegalSection[];
};

/** Horizontal dotted rule used between sections (2px dots, 8px pitch). */
const DOTTED_RULE_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
} as const;

/**
 * Shared legal page shell — framed column with both side border lines
 * (outer frame + inner dotted verticals). The text column is capped
 * between the inner vertical lines (`px-11 sm:px-14 md:px-16` inset and
 * `max-w-3xl`), so body text never crosses either line.
 */
export function LegalPage({ data }: { data: LegalPageData }) {
  return (
    <div className={`legal-policy ${inter.variable} relative z-10 flex min-h-screen flex-col ${data.pageClassName ?? ""}`}>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <div className="relative bg-white dark:bg-[#05070D]">
          <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
            <div className="relative mx-auto w-full max-w-[1860px] px-5 sm:px-8 md:px-10">
              <div className="relative">
                <SectionVerticals />

                <article className="relative px-11 py-16 sm:px-14 sm:py-20 md:px-16 md:py-24">
                  <div data-reveal className="mx-auto w-full max-w-6xl">
                    <p
                      className={`${archivoNarrow.className} text-[11px] font-medium tracking-[0.18em] text-[#0052FF] uppercase dark:text-[#7AA5FF]`}
                    >
                      {data.eyebrow}
                    </p>
                    <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-4xl leading-[1.06] font-medium tracking-tight text-balance text-black sm:text-5xl lg:text-6xl dark:text-white">
                      {data.title}
                    </h1>
                    <p className="mt-6 text-lg leading-relaxed text-black/60 dark:text-white/60">
                      {data.intro}
                    </p>
                    <p
                      className={`${archivoNarrow.className} mt-6 text-[11px] font-medium tracking-[0.16em] text-black/45 uppercase dark:text-white/45`}
                    >
                      Last updated {data.updated}
                    </p>

                    {data.sections.map((section) => (
                      <section key={section.heading} className="mt-12 first:mt-16">
                        <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-medium tracking-tight text-black sm:text-3xl dark:text-white">
                          {section.heading}
                        </h2>
                        {section.paragraphs?.map((paragraph) => (
                          <p
                            key={paragraph.slice(0, 32)}
                            className="mt-4 text-base leading-relaxed text-black/70 dark:text-white/70"
                          >
                            {paragraph}
                          </p>
                        ))}
                        {section.bullets ? (
                          <ul className="mt-4 space-y-2.5">
                            {section.bullets.map((bullet) => (
                              <li key={bullet.slice(0, 32)} className="flex items-start gap-2.5">
                                <Check
                                  aria-hidden
                                  className="mt-1 size-4 shrink-0 text-[#0052FF] dark:text-[#7AA5FF]"
                                  strokeWidth={1.5}
                                />
                                <span className="text-base leading-relaxed text-black/70 dark:text-white/70">
                                  {bullet}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </section>
                    ))}
                  </div>
                </article>
              </div>
            </div>

            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px"
              style={DOTTED_RULE_STYLE}
            />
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
