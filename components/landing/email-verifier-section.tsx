import { Suspense } from "react";
import { Geist } from "next/font/google";
import { NumberTicker } from "@/components/ui/number-ticker";
import { SolutionsBento } from "@/components/landing/solutions-bento";
import { PlatformFeatures } from "@/components/landing/platform-features";
const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});
const VERIFY_STATS = [
  { value: 24, decimals: 0, suffix: "K", label: "Placement tests" },
  { value: 4.8, decimals: 1, suffix: "M", label: "Emails validated" },
  { value: 2.5, decimals: 1, suffix: "K", label: "Domains in warmup" },
] as const;

export function EmailVerifierSection() {
  return (
    <section id="verify" className="relative w-full bg-white pt-24 dark:bg-[#05070D] pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24">
        {/* Paired vertical dotted borders at the content edges, running the full
            section height and connecting the verify-action lines above to the
            spam-check container below */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-20 [mask-image:linear-gradient(to_bottom,black_0%,black_78%,transparent_100%)]">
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

      <div className={`relative mx-auto w-full max-w-[1860px] px-5 sm:px-8 md:px-10 ${geist.className}`}>
        {/* Stats band: gradient field bleeding to the frame edges (validator-page style) */}
        <section
          aria-label="Reru in numbers"
          className="relative -mx-5 bg-gradient-to-b from-[#F2F2F2] to-white px-5 pt-16 pb-24 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10 dark:from-[#0D0F14] dark:to-[#05070D]"
        >
          <dl
            data-reveal
            className="mx-auto flex w-full max-w-[1200px] flex-col sm:flex-row"
          >
            {VERIFY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="grid flex-1 grid-rows-[auto_20px_1fr]"
              >
                {/* top: number, with vertical line segment on the left */}
                <dt className="border-l border-black/25 px-6 pt-8 pb-5 text-5xl font-normal tracking-tight text-black sm:text-6xl lg:text-7xl dark:border-white/25 dark:text-white">
                  <NumberTicker
                    value={stat.value}
                    decimalPlaces={stat.decimals}
                    className="font-normal tracking-tight text-black dark:text-white"
                  />
                  {stat.suffix}
                </dt>

                {/* middle: dot on the line + horizontal rule (gap in vertical line) */}
                <div aria-hidden className="relative">
                  <span className="absolute top-1/2 left-0 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/30 dark:bg-white/35" />
                  <span className="absolute top-1/2 right-3 left-3 h-px bg-black/25 dark:bg-white/25" />
                </div>

                {/* bottom: label, with vertical line segment continuing */}
                <dd className="border-l border-black/25 px-6 pt-5 pb-16 text-base font-normal text-black dark:border-white/25 dark:text-white">
                  {stat.label}
                </dd>
              </div>
            ))}

            {/* closing right edge (same line + dot structure) */}
            <div aria-hidden className="hidden w-0 grid-rows-[auto_20px_1fr] sm:grid">
              <div className="border-l border-black/25 pt-8 pb-5 dark:border-white/25">
                <span className="invisible block text-5xl sm:text-6xl lg:text-7xl">0</span>
              </div>
              <div className="relative">
                <span className="absolute top-1/2 left-0 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/30 dark:bg-white/35" />
              </div>
              <div className="border-l border-black/25 dark:border-white/25" />
            </div>
          </dl>
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-px"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, var(--dot-line) 0px, var(--dot-line) 2px, transparent 2px, transparent 8px)",
            }}
          />
        </section>

        <div data-reveal className="pt-20 sm:pt-24 md:pt-32">
          <h2 className="ml-8 max-w-4xl font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-pretty text-black dark:text-white sm:text-4xl sm:leading-[1.08] md:text-5xl md:leading-[1.06]">
            Everything you need before you hit send.
          </h2>

          <Suspense fallback={<div className="mt-10 min-h-[16rem] border-t border-black/10 bg-[#F4F4F5] dark:border-white/10 dark:bg-[#141414] md:mt-12" />}>
            <SolutionsBento />
          </Suspense>
        </div>

        <PlatformFeatures />
      </div>
    </section>
  );
}
