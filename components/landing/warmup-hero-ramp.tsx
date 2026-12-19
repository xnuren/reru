"use client";

import { Archivo_Narrow } from "next/font/google";
import { Tracker, type TrackerBlock } from "@/components/ui/tracker";
import { NumberTicker } from "@/components/ui/number-ticker";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Hero preview ramp: 30 days to a 100/day target (same ease-in curve as the calendar). */
const DAYS = 30;
const TARGET = 100;

function volumeOn(day: number) {
  return Math.round(TARGET * Math.pow(day / DAYS, 0.7));
}

const TOTAL = Array.from({ length: DAYS }, (_, i) => volumeOn(i + 1)).reduce(
  (sum, v) => sum + v,
  0,
);

/** White-alpha steps on the blue panel, by share of the full daily volume. */
const ALPHA_STEPS = [
  "bg-white/25",
  "bg-white/40",
  "bg-white/55",
  "bg-white/75",
  "bg-white",
] as const;

function alphaClass(share: number) {
  if (share < 0.15) return ALPHA_STEPS[0];
  if (share < 0.35) return ALPHA_STEPS[1];
  if (share < 0.55) return ALPHA_STEPS[2];
  if (share < 0.8) return ALPHA_STEPS[3];
  return ALPHA_STEPS[4];
}

const BLOCKS: TrackerBlock[] = Array.from({ length: DAYS }, (_, i) => {
  const day = i + 1;
  const volume = volumeOn(day);
  return {
    key: day,
    status: "brand",
    className: alphaClass(volume / TARGET),
    tooltip: `Day ${day}: ${volume} sends`,
    label: `Day ${day}: ${volume} sends`,
  };
});

const panelLabel = `${archivoNarrow.className} text-[11px] font-medium tracking-[0.16em] text-white/85 uppercase`;

/**
 * Blue gradient panel at the warmup hero's right, built on Craftwork's
 * Tracker (Blank): one block per ramp day, shade = that day's volume,
 * tooltip per day. Total sends tick up with the project's NumberTicker.
 */
export function WarmupHeroRamp() {
  return (
    <div
      className="relative flex min-h-[340px] flex-col overflow-hidden p-6"
      style={{
        backgroundImage: `
linear-gradient(
  90deg,
  rgba(0, 82, 255, 0.35) 0%,
  rgba(0, 82, 255, 0.08) 28%,
  transparent 50%,
  rgba(0, 82, 255, 0.08) 72%,
  rgba(0, 82, 255, 0.35) 100%
),
linear-gradient(
  180deg,
  #010b26 0%,
  #010b26 30%,
  #00349e 58%,
  #0052FF 82%,
  #7aa5ff 100%
)
`,
      }}
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/15 pb-6">
        <p className={panelLabel}>Warmup volume — 30 day preview</p>
      </div>

      <div className="mt-14">
        <Tracker
          data={BLOCKS}
          hoverEffect
          aria-label="Warmup volume by day over 30 days"
          className="h-16 sm:h-20"
        />
        <div className={`${panelLabel} mt-4 flex justify-between`}>
          <span>Day 1 — {volumeOn(1)}/day</span>
          <span>Day 30 — {TARGET}/day</span>
        </div>
      </div>

      <div className="mt-8 flex items-baseline gap-3 border-t border-dashed border-white/15 pt-5">
        <NumberTicker
          value={TOTAL}
          className="font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-white"
        />
        <span className={panelLabel}>sends over 30 days</span>
      </div>

      {/* Film grain over the gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`,
          backgroundSize: "180px 180px",
        }}
      />
    </div>
  );
}
