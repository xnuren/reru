import { Suspense } from "react";
import { Archivo_Narrow, Geist } from "next/font/google";
import { NumberTicker } from "@/components/ui/number-ticker";
import { SolutionsBento } from "@/components/landing/solutions-bento";
import { PlatformFeatures } from "@/components/landing/platform-features";
const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});
const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const VERIFY_STATS = [
  { value: 24, decimals: 0, suffix: "K", label: "Placement Tests" },
  { value: 4.8, decimals: 1, suffix: "M", label: "Emails Validated" },
  { value: 2.5, decimals: 1, suffix: "K", label: "Domains Under Warmup" },
] as const;

export function EmailVerifierSection() {
  return (
    <section id="verify" className="relative w-full bg-[#05070D] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24">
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
                  "repeating-linear-gradient(to bottom, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 2px, transparent 2px, transparent 8px)",
              }}
            />
          ))}
        </div>

      <div className={`relative mx-auto w-full max-w-[1860px] px-5 sm:px-8 md:px-10 ${geist.className}`}>
        <div data-reveal className="relative">
          {["top-0", "bottom-0"].map((pos) => (
            <span
              key={pos}
              aria-hidden
              className={`absolute inset-x-0 ${pos} h-px`}
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 2px, transparent 2px, transparent 8px)",
              }}
            />
          ))}
          <dl className="grid grid-cols-1 sm:grid-cols-3">
            {VERIFY_STATS.map((stat) => (
              <div key={stat.label} className="relative px-4 py-10 text-center sm:px-6 sm:py-14">
                <dt className="text-5xl font-medium tracking-tight text-white sm:text-6xl sm:leading-none">
                  <NumberTicker
                    value={stat.value}
                    decimalPlaces={stat.decimals}
                    className="font-medium tracking-tight text-white"
                  />
                  {stat.suffix}
                </dt>
                <dd
                  className={`${archivoNarrow.className} mt-1.5 text-sm font-normal text-white/45 uppercase sm:text-base`}
                >
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="pt-20 sm:pt-24 md:pt-32">
          <h2 className="ml-8 max-w-4xl font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-pretty text-white sm:text-4xl sm:leading-[1.08] md:text-5xl md:leading-[1.06]">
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
