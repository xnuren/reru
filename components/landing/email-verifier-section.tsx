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
  { value: 24, decimals: 0, suffix: "K", label: "Placement Tests" },
  { value: 4.8, decimals: 1, suffix: "M", label: "Emails Validated" },
  { value: 2.5, decimals: 1, suffix: "K", label: "Domains Under Warmup" },
] as const;

export function EmailVerifierSection() {
  return (
    <section id="verify" className="w-full bg-[#05070D] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24">
      <div className={`mx-auto w-full max-w-[1860px] px-5 sm:px-8 md:px-10 ${geist.className}`}>
        <div data-reveal className="border-y border-white/15">
          <dl className="grid grid-cols-1 sm:grid-cols-3">
            {VERIFY_STATS.map((stat, index) => (
              <div key={stat.label} className="relative px-4 py-7.5 sm:px-6 sm:py-10.5">
                {index > 0 ? (
                  <span
                    aria-hidden
                    className="absolute top-3 bottom-3 left-0 hidden w-px bg-white/20 sm:block"
                  />
                ) : null}
                <dt className="text-[1.75rem] font-medium tracking-tight text-white sm:text-3xl sm:leading-none">
                  <NumberTicker
                    value={stat.value}
                    decimalPlaces={stat.decimals}
                    className="font-medium tracking-tight text-white"
                  />
                  {stat.suffix}
                </dt>
                <dd className="mt-1.5 text-sm font-normal text-white/45 sm:text-base">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="pt-20 sm:pt-24 md:pt-32">
          <h2 className="max-w-4xl font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-pretty text-white sm:text-4xl sm:leading-[1.08] md:text-5xl md:leading-[1.06]">
            Pay for the emails you validate, not for a plan you might never use up.
          </h2>

          <Suspense fallback={<div className="mt-10 min-h-[16rem] border-t border-white/10 bg-[#141414] md:mt-12" />}>
            <SolutionsBento />
          </Suspense>
        </div>

        <PlatformFeatures />
      </div>
    </section>
  );
}
