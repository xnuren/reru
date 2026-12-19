"use client";

import { useEffect, useRef } from "react";
import { useDarkTheme } from "@/lib/use-dark-theme";

// Top edge of the wave as [x, y] fractions of the canvas, traced left to right.
const RIDGE = [
  [0, 1.08], [0.1, 0.94], [0.18, 0.87], [0.28, 0.94], [0.39, 0.67], [0.48, 0.66],
  [0.57, 0.72], [0.66, 0.55], [0.75, 0.36], [0.82, 0.14], [0.89, 0.05], [1.15, 0],
];

const COLORS_LIGHT = [
  "#0052FF", "#0052FF", "#0052FF", "#2E72FF", "#003BB8",
  "#66A0FF", "#7AA5FF", "#A8D4FF", "#C9DCFF",
];
const COLORS_DARK = [
  "#0052FF", "#0052FF", "#0052FF", "#2E72FF", "#003BB8",
  "#001F66", "#000000", "#66A0FF", "#A8D4FF",
];

function ridgeAt(x: number) {
  for (let i = 1; i < RIDGE.length; i++) {
    const [x0, y0] = RIDGE[i - 1];
    const [x1, y1] = RIDGE[i];
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return 0;
}

// Seeded random, so the artwork is identical on every load and resize.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function paintLayers(width: number, height: number, dpr: number, dark: boolean) {
  const COLORS = dark ? COLORS_DARK : COLORS_LIGHT;
  const rand = seeded(42);
  const unit = Math.max(width, 800) / 1164;
  const layers = Array.from({ length: 3 }, () => {
    const canvas = document.createElement("canvas");
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.lineCap = "butt";
    return { canvas, ctx };
  });

  const clusters = Array.from({ length: 520 }, (_, i) => {
    const x = rand() * 1.12;
    const top = ridgeAt(x);
    // The first 80 clusters trace the ridge; the rest fill the body below it.
    const y = i < 80 ? top + rand() * 0.04 : top + Math.pow(rand(), 0.9) * (1.12 - top);
    return { x: x * width, y: y * height, depth: (y - top) / (1.12 - top || 1) };
  }).sort((a, b) => a.y - b.y);

  clusters.forEach((cluster, index) => {
    const { ctx } = layers[Math.min(2, Math.floor((index / clusters.length) * 3))];
    const count = 6 + Math.floor(rand() * 12);
    const color = COLORS[Math.floor(rand() * (cluster.depth < 0.15 ? 5 : COLORS.length))];
    const length = (50 + rand() * 120) * unit;
    const arc = (10 + rand() * 35) * unit;

    for (let i = 0; i < count; i++) {
      const x = cluster.x + i * 6.5 * unit;
      const y = cluster.y - Math.sin((i / count) * Math.PI) * arc + rand() * 8 * unit;
      const len = length * (0.75 + rand() * 0.5);
      const endX = x + len * 0.5;
      const endY = y + len;
      const fill = ctx.createLinearGradient(x, y, endX, endY);
      fill.addColorStop(0, color);
      fill.addColorStop(0.65, color);
      fill.addColorStop(1, `${color}00`);
      ctx.strokeStyle = fill;
      ctx.lineWidth = (1.5 + rand() * 2.5) * unit;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      // thin white highlight gives each rod its glossy 3D edge (visible over blue rods)
      ctx.strokeStyle = dark ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.55)";
      ctx.lineWidth = 0.8 * unit;
      ctx.beginPath();
      ctx.moveTo(x + 1.4 * unit, y);
      ctx.lineTo(x + 1.4 * unit + len * 0.3, y + len * 0.6);
      ctx.stroke();

      if (rand() > 0.55) {
        ctx.fillStyle = dark ? "#FFFFFF" : "#003BB8";
        ctx.fillRect(x - 1.5 * unit, y - 1.5 * unit, 3.5 * unit, 3.5 * unit);
      }
    }
  });

  return layers.map((layer) => layer.canvas);
}

export default function RodBackground({
  className = "",
  paused = false,
  bg = "bg-white",
}: {
  className?: string;
  paused?: boolean;
  /** Tailwind bg utility for the canvas base (the artwork is painted over it). */
  bg?: string;
}) {
  const dark = useDarkTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  // Skips rAF work while the canvas is scrolled out of view.
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let layers: HTMLCanvasElement[] = [];
    let width = 0;
    let height = 0;
    let time = 0;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      layers.forEach((layer, i) => {
        const wave = reduce ? 0 : Math.sin(time + i * 1.8) * (3 + i * 2);
        ctx.drawImage(layer, wave * 0.5, wave, width, height);
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layers = paintLayers(width, height, dpr, dark);
      draw();
    };

    const tick = () => {
      if (!pausedRef.current && visibleRef.current) {
        time += 0.012;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry?.isIntersecting ?? true;
    });
    visibility.observe(canvas);
    if (!reduce) frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`absolute inset-0 h-full w-full ${bg} ${className}`}
    />
  );
}