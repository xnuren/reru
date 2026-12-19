"use client";

import { useMemo, useState } from "react";
import { Archivo_Narrow } from "next/font/google";
import { ActivityHeatmap } from "@/components/amicro/ActivityHeatmap";
import { useDarkTheme } from "@/lib/use-dark-theme";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const RAMP_DAYS = [14, 21, 30] as const;

/** Blue scale steps (existing spam-panel tints) for the Less/More legend. */
const SCALE = ["#EAF1FF", "#C9DCFF", "#7AA5FF", "#0047DB", "#0052FF"] as const;

function volumeOn(day: number, days: number, target: number) {
  return Math.round(target * Math.pow(day / days, 0.7));
}

/** Heatmap value step 0-4 by share of full volume. */
function cellStep(share: number) {
  if (share < 0.12) return 0;
  if (share < 0.32) return 1;
  if (share < 0.55) return 2;
  if (share < 0.8) return 3;
  return 4;
}

const labelClass = `${archivoNarrow.className} text-[11px] font-medium tracking-[0.16em] text-black/60 uppercase dark:text-white/60`;

function LedgerRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-black/10 py-3.5 dark:border-white/10">
      <span className={labelClass}>{label}</span>
      <span className="font-[family-name:var(--font-manrope)] text-xl font-medium tracking-tight text-black tabular-nums dark:text-white">
        {value}
      </span>
    </div>
  );
}

/**
 * The ramp as a calendar, rendered by Craftwork's pre-built Activity
 * Dither Heatmap (Amicro): one dithered cell per day, weeks as columns,
 * blue intensity encoding that day's volume, cells morphing when the
 * controls change. Controls and the side ledger stay application logic.
 */
export function WarmupCalendar() {
  const dark = useDarkTheme();
  const [days, setDays] = useState<number>(21);
  const [target, setTarget] = useState(100);

  const { data, dayNumbers, total, dayOne } = useMemo(() => {
    // Transposed for the component: 7 weekday columns, weeks as rows, so a
    // 2-5 week ramp fills the canvas width instead of a narrow column grid.
    const weeks = Math.ceil(days / 7);
    const grid: number[][] = [];
    const labels: Array<Array<number | null>> = [];
    let sum = 0;
    for (let d = 0; d < 7; d++) {
      const column: number[] = [];
      const labelColumn: Array<number | null> = [];
      for (let w = 0; w < weeks; w++) {
        const day = w * 7 + d + 1;
        if (day > days) {
          column.push(-1);
          labelColumn.push(null);
        } else {
          const volume = volumeOn(day, days, target);
          sum += volume;
          column.push(cellStep(target > 0 ? volume / target : 0));
          labelColumn.push(day);
        }
      }
      grid.push(column);
      labels.push(labelColumn);
    }
    return { data: grid, dayNumbers: labels, total: sum, dayOne: volumeOn(1, days, target) };
  }, [days, target]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
      {/* Heatmap canvas (Craftwork component) */}
      <div>
        <ActivityHeatmap
          key={dark ? "dark" : "light"}
          data={data}
          dayNumbers={dayNumbers}
          total={total}
          totalLabel="sends over the ramp"
          theme={dark ? "dark" : "light"}
        />

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className={labelClass}>Less</p>
          <div className="flex items-center gap-1" aria-hidden>
            {SCALE.map((color) => (
              <span key={color} className="size-3.5" style={{ backgroundColor: color }} />
            ))}
          </div>
          <p className={labelClass}>More sends / day</p>
        </div>

        <p className={`${labelClass} mt-3 leading-relaxed`}>
          Each row is a week, columns run Monday to Sunday.
        </p>

        <p className="sr-only" aria-live="polite">
          {days}-day ramp to {target} sends per day. Day 1 sends {dayOne}. Total over the
          ramp: {total.toLocaleString("en-US")} sends.
        </p>
      </div>

      {/* Controls + ledger */}
      <div>
        <div>
          <span id="warmup-cal-days-label" className={labelClass}>
            Ramp length
          </span>
          <div
            role="group"
            aria-labelledby="warmup-cal-days-label"
            className="mt-2 flex flex-wrap gap-[3px]"
          >
            {RAMP_DAYS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={days === option}
                onClick={() => setDays(option)}
                className={`h-10 px-4 font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] ${
                  days === option
                    ? "bg-[#0052FF] text-white"
                    : "bg-[#F4F4F5] text-black hover:bg-black hover:text-white dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-black"
                }`}
              >
                {option} days
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="warmup-cal-target" className={labelClass}>
              Daily volume at full ramp
            </label>
            <span className="font-mono text-sm text-black dark:text-white">{target}/day</span>
          </div>
          <input
            id="warmup-cal-target"
            type="range"
            min={10}
            max={500}
            step={10}
            value={target}
            onChange={(event) => setTarget(Number(event.target.value))}
            className="mt-3 w-full accent-[#0052FF]"
          />
        </div>

        <div className="mt-8" aria-live="polite">
          <LedgerRow label="Day 1 sends" value={`${dayOne}`} />
          <LedgerRow label="Full volume reached" value={`Day ${days} · ${target}/day`} />
        </div>

        <p className={`${labelClass} mt-5 leading-relaxed`}>
          Illustrative pacing preview — your schedule is set when you connect your domain.
        </p>
      </div>
    </div>
  );
}
