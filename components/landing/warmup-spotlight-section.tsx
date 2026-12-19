import { Archivo_Narrow } from "next/font/google";
import { ChartLine, Check, Send, Sparkles, type LucideIcon } from "lucide-react";

/** Archivo Narrow for the “compared to” caption — always uppercase. */
const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/**
 * Centred spotlight stats band under the warmup bento, in the shape of the
 * Krea reference section: huge two-line heading, “compared to” pill row,
 * and a paragraph with inline chip, badge, strikethrough and emphasized
 * phrases. Static from the start (no reveal).
 */

export type WarmupSpotlightPill = {
  label: string;
  icon: "send" | "sparkles";
  highlighted?: boolean;
};

export type WarmupSpotlightData = {
  headingLines: [string, string];
  comparedTo: string;
  pills: [WarmupSpotlightPill, WarmupSpotlightPill];
  paragraph: {
    start: string;
    strong1: string;
    showChip: boolean;
    middle: string;
    badge: string;
    end: string;
    struck: string;
    strong2: string;
  };
};

export const WARMUP_SPOTLIGHT: WarmupSpotlightData = {
  headingLines: ["Build your reputation", "in 28 days."],
  comparedTo: "Compared to",
  pills: [
    { label: "Cold sending", icon: "send" },
    { label: "Manual warmup", icon: "sparkles", highlighted: true },
  ],
  paragraph: {
    start: "Reru is domain warmup built for deliverability. It raises volume ",
    strong1: "only as fast as reputation allows",
    showChip: true,
    middle: ", reaches full sending in under ",
    badge: "28 days",
    end: ", with sender score checked daily, not weekly — ",
    struck: "burned domains",
    strong2: "healthy ones.",
  },
};

const PILL_ICONS: Record<WarmupSpotlightPill["icon"], LucideIcon> = {
  send: Send,
  sparkles: Sparkles,
};

export function WarmupSpotlightSection({
  data = WARMUP_SPOTLIGHT,
}: { data?: WarmupSpotlightData } = {}) {
  const { headingLines, comparedTo, pills, paragraph } = data;
  return (
    <section
      aria-label="Warmup results compared"
      className="relative overflow-hidden bg-white dark:bg-[#05070D]"
    >
      <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 px-5 py-20 text-center sm:px-8 sm:py-28 md:px-10 md:py-36 dark:border-white/10">
        <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-pretty text-black sm:text-5xl sm:leading-[1.05] lg:text-6xl dark:text-white">
          {headingLines.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </h2>
        <p
          className={`${archivoNarrow.className} mt-6 text-base tracking-[0.08em] text-black/45 uppercase dark:text-white/45`}
        >
          {comparedTo}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {pills.map((pill) => {
            const Icon = PILL_ICONS[pill.icon];
            return (
              <span
                key={pill.label}
                className={`${archivoNarrow.className} inline-flex items-center gap-1.5 px-4 py-2 text-base tracking-[0.04em] uppercase ${
                  pill.highlighted
                    ? "bg-[#EAF1FF] font-medium text-black dark:bg-[#0052FF]/20 dark:text-white"
                    : "bg-black/[0.04] text-black/60 dark:bg-white/[0.06] dark:text-white/60"
                }`}
              >
                <Icon aria-hidden className="size-4" fill="currentColor" stroke="none" />
                {pill.label}
              </span>
            );
          })}
        </div>
        <p className="mx-auto mt-16 max-w-2xl text-lg leading-snug text-pretty text-black/45 sm:mt-20 sm:text-xl dark:text-white/45">
          {paragraph.start}
          <strong className="font-semibold text-black dark:text-white">{paragraph.strong1}</strong>
          {paragraph.showChip && (
            <ChartLine
              aria-hidden
              strokeWidth={2.25}
              className="mx-1 inline size-[18px] text-[#0052FF] align-[-3px]"
            />
          )}
          {paragraph.middle}
          <span className="inline-flex items-center gap-1 font-semibold whitespace-nowrap text-black dark:text-white">
            <Check aria-hidden strokeWidth={3} className="size-4 text-[#0052FF]" />
            {paragraph.badge}
          </span>
          {paragraph.end}
          <s className="text-black/35 dark:text-white/35">{paragraph.struck}</s>{" "}
          <strong className="font-semibold text-black dark:text-white">{paragraph.strong2}</strong>
        </p>
      </div>
    </section>
  );
}
