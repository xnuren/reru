import { Archivo_Narrow } from "next/font/google";
import RodBackground from "@/components/landing/rod-background";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Horizontal dotted rule (2px dots, 8px pitch). */
const DOTTED_RULE_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
} as const;

const STATS = [
  { value: "543ms", label: "Median verdict time" },
  { value: "$1", label: "Per check run" },
  { value: "100", label: "Free checks every month" },
] as const;

/**
 * Bold stats band adapted for reru: oversized Manrope figure with a title
 * block and rod artwork, over three supporting stats. Figures reuse the
 * site's existing claims (4.8M validated, 543ms median, $1/run, 100 free).
 */
export function BoldStats() {
  return (
    <section aria-label="API integration" className="relative py-16 sm:py-20 md:py-24">
      <div data-reveal className="relative flex flex-col gap-16">
        <div className="relative flex flex-col justify-between gap-8 pb-10 md:flex-row md:items-center">
          <div className="flex flex-col gap-4 md:flex-row md:items-baseline">
            <span className="shrink-0 font-[family-name:var(--font-manrope)] text-7xl font-medium tracking-tight text-black dark:text-white lg:text-8xl">
              4.8M
            </span>
            <div className="max-w-xs">
              <h3 className="font-[family-name:var(--font-manrope)] text-xl font-medium tracking-tight text-black dark:text-white">
                Emails validated
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-black/55 dark:text-white/55">
                Syntax, MX, disposable and catch-all verdicts from one API call — the same payload
                as the dashboard.
              </p>
            </div>
          </div>
          <div
            aria-hidden
            className="relative h-52 w-full shrink-0 overflow-hidden sm:w-96"
          >
            <RodBackground bg="bg-white dark:bg-[#05070D]" className="z-0" />
          </div>
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-px"
            style={DOTTED_RULE_STYLE}
          />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-black dark:text-white md:text-5xl">
                {stat.value}
              </p>
              <p
                className={`${archivoNarrow.className} mt-2 text-[11px] font-medium tracking-[0.2em] text-black/45 dark:text-white/45 uppercase`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 -mx-5 h-px sm:-mx-8 md:-mx-10"
        style={DOTTED_RULE_STYLE}
      />
    </section>
  );
}

export default BoldStats;
