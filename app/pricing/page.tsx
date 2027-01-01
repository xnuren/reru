import { Archivo_Narrow } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { PricingSection } from "@/components/landing/pricing-section";
import { FaqSection } from "@/components/landing/faq-section";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import Footer01 from "@/components/ui/footer-01";

const PRICING_FAQS = [
  {
    q: "How much does email validation cost?",
    a: "Pay as you go is $0.10 per 1,000 emails checked. There is no subscription or monthly minimum — you only pay for the checks you run, and credits never expire. Starter is free forever.",
  },
  {
    q: "Do I need a fixed plan or subscription?",
    a: "No. Pay as you go has no fixed plan and no monthly minimum. Buy credits when you need them for validation and spam checker tests, and unused credits stay valid because they never expire.",
  },
  {
    q: "Is the Starter plan really free?",
    a: "Yes. Starter is $0 forever and includes email validation and a spam checker placement test. No credit card is needed to start.",
  },
  {
    q: "What does Enterprise include, and how do I get it?",
    a: "Enterprise is custom-priced for high-volume sending, with dedicated API rate limits, volume pricing, custom invoicing and contracts, and priority support. Email enterprise@reru.io and we will set up a plan around your volume.",
  },
] as const;

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export default function PricingPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="relative bg-white dark:bg-[#05070D]">
          <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
            {/* Paired vertical dotted borders running the full page height
                (same positions as the FAQ section's own lines); all content
                below is inset to the inner pair so nothing crosses it. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 [mask-image:linear-gradient(to_bottom,black_0%,black_calc(100%-160px),transparent_100%)]"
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
            <div className="mx-auto w-full max-w-[1860px] px-[3.75rem] py-24 sm:px-[4.5rem] sm:py-28 md:px-20 md:py-32">
              <PricingSection />
            </div>
            <FaqSection faqs={PRICING_FAQS} showVerticals={false} />

            {/* Enterprise contact strip */}
            <section
              aria-label="Enterprise"
              className="border-t border-black/10 dark:border-white/10"
            >
              <div className="relative z-10 grid gap-6 px-[3.75rem] py-24 sm:px-[4.5rem] sm:py-28 md:px-20 md:py-32 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-black dark:text-white sm:text-4xl">
                    Need a custom plan?
                  </h2>
                  <p
                    className={`${archivoNarrow.className} mt-3 max-w-xl text-base leading-relaxed tracking-[0.06em] text-black/55 uppercase dark:text-white/55`}
                  >
                    Custom invoicing and contracts, dedicated API rate limits,
                    volume pricing, and priority support. Email{" "}
                    <a
                      href="mailto:enterprise@reru.io"
                      className="text-[#0052FF] underline underline-offset-4 transition-colors hover:text-[#7AA5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF]"
                    >
                      enterprise@reru.io
                    </a>{" "}
                    and we will set up a plan around your volume.
                  </p>
                </div>
                <a
                  href="mailto:enterprise@reru.io"
                  className="group inline-flex h-10 items-center justify-center gap-1.5 bg-[#0052FF] px-5 font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight text-white transition-colors hover:bg-[#0047db] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] dark:bg-white dark:text-black dark:hover:bg-white/90 lg:justify-self-end"
                >
                  Contact Enterprise
                  <ArrowUpRight
                    className="size-5 text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#0052FF]"
                    aria-hidden
                  />
                </a>
              </div>
            </section>

            {/* Final CTA */}
            <section
              aria-label="Start free"
              className="border-t border-black/10 dark:border-white/10"
            >
              <div className="px-[3.75rem] py-20 text-center sm:px-[4.5rem] sm:py-24 md:px-20 md:py-28">
                <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-pretty text-black dark:text-white sm:text-5xl sm:leading-[1.08] md:text-6xl md:leading-[1.04]">
                  Start with Starter —{" "}
                  <a
                    href="https://auth.reru.io/signup"
                    className="text-[#0052FF] transition-colors hover:text-[#7AA5FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0052FF] dark:text-[#7AA5FF] dark:hover:text-[#7AA5FF]"
                  >
                    free forever.
                  </a>
                </h2>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-snug text-pretty text-black/45 sm:text-xl dark:text-white/45">
                  Validate your first list and run a spam test on us — no
                  credit card required, and credits never expire when you
                  upgrade.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="https://auth.reru.io/signup"
                    className="group inline-flex h-10 items-center gap-1.5 bg-[#0052FF] px-5 font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight text-white transition-colors hover:bg-[#0047db] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] dark:bg-white dark:text-black dark:hover:bg-white/90"
                  >
                    Start free trial
                    <ArrowUpRight
                      className="size-5 text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#0052FF]"
                      aria-hidden
                    />
                  </a>
                  <a
                    href="/products/validator"
                    className="inline-flex h-10 items-center px-5 font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight text-black transition-colors hover:text-[#0052FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] dark:text-white dark:hover:text-white/80"
                  >
                    Explore the validator
                  </a>
                </div>
              </div>
            </section>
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
