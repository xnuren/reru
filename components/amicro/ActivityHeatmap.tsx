// Activity Dither Heatmap from Amicro by Syed Subhan Uddin
// Copyright (c) 2026 SYED SUBHAN UDDIN. Licensed under MIT: https://github.com/Subhan-code/Amicro--Micro-transitions-/blob/main/LICENSE
// Source: https://github.com/Subhan-code/Amicro--Micro-transitions- (43c29ce), via craftwork.design
//
// Adapted for reru (via Craftwork component export): data/total/theme are now
// props instead of built-in demo periods and sin/cos filler data; the dither
// canvas colors map to reru's blue scale for light and dark grounds; cell
// size fits the container (up to 96px, row count follows the data) and
// optional day numbers are drawn
// when cells are large enough. Animation, morph and reduced-motion behavior
// are unchanged.

"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useCanvasSetup } from "@/lib/useCanvasSetup";

const smoothstep = (min: number, max: number, value: number) => {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * (3 - 2 * x);
};

const hash = (x: number, y: number) => {
  const h = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return h - Math.floor(h);
};

function AnimatedNumber({ value }: { value: number }) {
  const prefersReducedMotion = useReducedMotion();
  const spring = useSpring(value, { stiffness: 190, damping: 27, mass: 0.7 });
  const display = useTransform(spring, (current) =>
    Math.round(current).toLocaleString("en-US"),
  );
  useEffect(() => {
    if (prefersReducedMotion) spring.jump(value);
    else spring.set(value);
  }, [value, spring, prefersReducedMotion]);
  return <motion.span className="tabular-nums">{display}</motion.span>;
}

/** Dither fills by value step (0-4): reru blue alphas on light, pale blues on dark. */
const LIGHT_COLORS = [
  "rgba(0,82,255,0.12)",
  "rgba(0,82,255,0.30)",
  "rgba(0,82,255,0.52)",
  "rgba(0,82,255,0.78)",
  "rgba(0,82,255,1)",
];
const DARK_COLORS = [
  "rgba(122,165,255,0.22)",
  "rgba(122,165,255,0.45)",
  "rgba(122,165,255,0.68)",
  "rgba(46,114,255,0.92)",
  "#0052FF",
];

export function ActivityHeatmap({
  data,
  dayNumbers,
  total,
  totalLabel = "contributions",
  theme = "dark",
  compact = false,
}: {
  /** Column × row grid of value steps 0-4; -1 renders an empty cell. */
  data: number[][];
  /** Optional parallel grid of labels drawn inside large cells. */
  dayNumbers?: Array<Array<number | null>>;
  total: number;
  totalLabel?: string;
  theme?: "dark" | "light";
  compact?: boolean;
}) {
  const { canvasRef, rect, isVisible, reducedMotion } = useCanvasSetup();

  const targetDataRef = useRef(data);
  const fromDataRef = useRef(data);
  const morphStartTimeRef = useRef(0);
  const timeRef = useRef(0);

  useEffect(() => {
    fromDataRef.current = targetDataRef.current;
    targetDataRef.current = data;
    morphStartTimeRef.current = performance.now();
  }, [data]);

  const dayNumbersRef = useRef(dayNumbers);
  useEffect(() => {
    dayNumbersRef.current = dayNumbers;
  }, [dayNumbers]);

  useEffect(() => {
    let req: number;
    const draw = () => {
      if (!isVisible.current) {
        req = requestAnimationFrame(draw);
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width: w, height: h } = rect.current;
      if (w === 0 || h === 0) {
        req = requestAnimationFrame(draw);
        return;
      }

      timeRef.current += reducedMotion ? 0 : 0.02;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const prog = reducedMotion
        ? 1
        : Math.min(1, (performance.now() - morphStartTimeRef.current) / 500);
      const e = 1 - Math.pow(2, -10 * prog);

      const weeks = Math.max(fromDataRef.current.length, targetDataRef.current.length);
      // Rows are the longest column (reru passes weeks as rows, 7 weekday
      // columns), so height follows the data instead of a fixed 7.
      const rows = Math.max(
        1,
        ...fromDataRef.current.map((col) => col.length),
        ...targetDataRef.current.map((col) => col.length),
      );
      let cellSize = Math.floor((w - 16) / Math.max(1, weeks));
      cellSize = Math.max(12, Math.min(96, cellSize));
      let gap = Math.max(2, Math.round(cellSize * 0.16));
      let totalH = rows * cellSize + (rows - 1) * gap;
      if (totalH > h - 8) {
        cellSize = Math.max(8, Math.floor((h - 8 - (rows - 1) * gap) / rows));
        gap = Math.max(2, Math.round(cellSize * 0.16));
        totalH = rows * cellSize + (rows - 1) * gap;
      }
      const totalW = weeks * cellSize + (weeks - 1) * gap;

      const startX = (w - totalW) / 2;
      const startY = (h - totalH) / 2;

      const colors = theme === "dark" ? DARK_COLORS : LIGHT_COLORS;
      const cell = Math.max(2, Math.round(cellSize / 4));
      const t2 = timeRef.current;

      for (let wk = 0; wk < weeks; wk++) {
        for (let d = 0; d < rows; d++) {
          const targetVal = targetDataRef.current[wk]?.[d] ?? 0;
          const fromVal = fromDataRef.current[wk]?.[d] ?? 0;
          if (targetVal < 0 && fromVal <= 0) continue;
          const val = fromVal + (Math.max(0, targetVal) - Math.max(0, fromVal)) * e;

          const x = startX + wk * (cellSize + gap);
          const y = startY + d * (cellSize + gap);

          const colorIdx = Math.max(0, Math.min(4, Math.round(val)));

          ctx.save();
          ctx.beginPath();
          ctx.rect(x, y, cellSize, cellSize);
          ctx.clip();

          ctx.globalAlpha = 0.85;
          ctx.fillStyle = colors[colorIdx];

          for (let tx = Math.floor(x); tx <= Math.ceil(x + cellSize); tx += cell) {
            for (let ty = Math.floor(y); ty <= Math.ceil(y + cellSize); ty += cell) {
              const jx = tx + cell / 2;
              const jy = ty + cell / 2;
              const jit = hash(jx, jy);

              const waveRaw = reducedMotion
                ? 0
                : Math.sin(jx * 0.05 + t2) + Math.sin(jy * 0.05 + t2 * 0.7);
              const mod = smoothstep(-1.5, 1.5, waveRaw);

              const sz = cell * (0.4 + 0.4 * mod) * (0.8 + 0.4 * jit);
              ctx.fillRect(tx + (cell - sz) / 2, ty + (cell - sz) / 2, sz, sz);
            }
          }
          ctx.restore();

          const dayNum = dayNumbersRef.current?.[wk]?.[d];
          if (dayNum != null && cellSize >= 26) {
            ctx.fillStyle =
              theme === "dark"
                ? "#FFFFFF"
                : colorIdx >= 3
                  ? "#FFFFFF"
                  : "rgba(0,0,0,0.85)";
            ctx.font = `500 ${Math.round(cellSize * 0.36)}px ui-monospace, monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(String(dayNum), x + cellSize / 2, y + cellSize / 2 + 1);
          }
        }
      }
      ctx.restore();
      req = requestAnimationFrame(draw);
    };
    req = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(req);
    // theme is captured per mount; theme flips remount via key in the wrapper
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <div className="flex w-full flex-col items-center gap-2">
        {!compact && (
          <div className="flex w-full items-center justify-between px-2">
            <span
              className={`text-xs font-semibold ${theme === "dark" ? "text-white" : "text-black"}`}
            >
              <AnimatedNumber value={total} /> {totalLabel}
            </span>
          </div>
        )}
        <div className="flex w-full justify-center">
          <canvas ref={canvasRef} className="h-[300px] w-full sm:h-[340px]" />
        </div>
      </div>
    </div>
  );
}
