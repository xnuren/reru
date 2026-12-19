import type { LucideIcon } from "lucide-react";
import { Archivo_Narrow } from "next/font/google";
import { Asterisk, Sparkle, Sparkles } from "lucide-react";

/** Archivo Narrow for the stage bullet lists — always uppercase. */
const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/**
 * “Warmup process.” timeline band under the warmup bento, in the shape of
 * the elDinero reference section: huge heading, four numbered stages with
 * durations, a connected segmented progress bar with a knife-tilted end,
 * and dash bullet lists — on a white band in light, dark ground in dark.
 */

export type WarmupProcessStepData = {
  duration?: string;
  title: string;
  icon: "asterisk" | "sparkle" | "sparkles";
  bullets: string[];
};

export type WarmupProcessData = {
  heading: string;
  steps: WarmupProcessStepData[];
};

export const WARMUP_PROCESS: WarmupProcessData = {
  heading: "Warmup process.",
  steps: [
    {
      duration: "Week 1",
      title: "Foundation",
      icon: "asterisk",
      bullets: [
        "Domain and mailbox setup",
        "SPF, DKIM and DMARC records",
        "Seed sends to engaged inboxes",
      ],
    },
    {
      duration: "Weeks 2–3",
      title: "Ramp up",
      icon: "sparkle",
      bullets: [
        "Daily volume climbs in small steps",
        "Reads, replies and forwards grow",
        "Spam-folder watch on every send",
      ],
    },
    {
      duration: "Week 4",
      title: "Reputation",
      icon: "sparkles",
      bullets: [
        "Sender score checked daily",
        "Blocklist scans before scaling",
        "Placement tuned per provider",
      ],
    },
    {
      duration: "Day 28",
      title: "Full volume",
      icon: "asterisk",
      bullets: ["Full daily volume unlocked", "Campaigns send at full pace", "Ongoing reputation monitoring"],
    },
  ],
};

const STEP_ICONS: Record<WarmupProcessStepData["icon"], LucideIcon> = {
  asterisk: Asterisk,
  sparkle: Sparkle,
  sparkles: Sparkles,
};

/** Progress segment fills, dark to full white across the four stages. */
const SEGMENT_FILLS = [
  "bg-black/10 dark:bg-white/10",
  "bg-black/25 dark:bg-white/25",
  "bg-black/50 dark:bg-white/50",
  "bg-black dark:bg-white",
] as const;

function ProcessStep({ step, index }: { step: WarmupProcessStepData; index: number }) {
  const Icon = STEP_ICONS[step.icon];
  return (
    <div>
      <p className="text-xs font-medium tracking-[0.12em] text-black/40 uppercase dark:text-white/40">
        {step.duration ?? "\u00A0"}
      </p>
      <h3 className="mt-3 flex items-center gap-2 text-xl font-medium tracking-tight text-black sm:text-2xl dark:text-white">
        {String(index + 1).padStart(2, "0")} {step.title}
        <Icon aria-hidden fill="currentColor" stroke="none" className="size-5 shrink-0" />
      </h3>
      {/* Connected segment: negative margins bridge the column gaps and the
          skew slants every joint; the last segment ends in a knife tilt */}
      <div
        aria-hidden
        className={`mt-5 h-3 ${
          index === 0
            ? "-mr-3 sm:-mr-4"
            : index === 3
              ? "-ml-3 sm:-ml-4"
              : "-mx-3 sm:-mx-4"
        }`}
      >
        <div
          className={`h-full w-full -skew-x-[18deg] ${SEGMENT_FILLS[index] ?? "bg-black dark:bg-white"}`}
        />
      </div>
      <ul className="mt-6 space-y-4">
        {step.bullets.map((bullet) => (
          <li
            key={bullet}
            className={`${archivoNarrow.className} flex gap-2.5 text-base leading-relaxed tracking-[0.02em] text-black/55 uppercase dark:text-white/50`}
          >
            <span aria-hidden className="shrink-0 text-black/35 dark:text-white/35">
              -
            </span>
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WarmupProcessSection({
  data = WARMUP_PROCESS,
}: { data?: WarmupProcessData } = {}) {
  return (
    <section aria-label="Warmup process" className="relative bg-white dark:bg-[#05070D]">
      <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 px-5 py-20 sm:px-8 sm:py-28 md:px-10 md:py-36 dark:border-white/10">
        <h2 className="max-w-3xl font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-pretty text-black sm:text-5xl sm:leading-[1.05] lg:text-6xl dark:text-white">
          {data.heading}
        </h2>
        <div className="mt-16 grid gap-12 sm:mt-20 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {data.steps.map((step, i) => (
            <ProcessStep key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
