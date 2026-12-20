"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Archivo_Narrow } from "next/font/google";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Shared wrapper for the dashed line illustrations inside each card. */
function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -right-[18%] -bottom-[38%] h-[135%] w-auto text-black/25 dark:text-white/25"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="2.5 2.5"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** Progress chart: first 10% of the path lit, the rest deep-dark dotted to complete. */
const ProgressChartArt = (
  <Art>
    {/* Grid */}
    <path d="M32 24v116M64 24v116M96 24v116M128 24v116" strokeOpacity="0.45" />
    <path d="M16 140h130" strokeOpacity="0.45" />
    {/* Remaining path (deep dark, dotted) */}
    <path
      d="M32 123L48 118L78 96L104 78L128 54L146 34"
      stroke="#0b1e3d"
      strokeOpacity="0.9"
    />
    {/* Completed first 10% (solid, bright) */}
    <path d="M16 128L32 123" stroke="#0052FF" strokeDasharray="none" strokeWidth="1.6" />
    {/* Progress endpoint marker */}
    <circle cx="32" cy="123" r="3" fill="#0052FF" stroke="none" />
  </Art>
);

/** Medal with star center and ribbon tails. */
const MedalArt = (
  <Art>
    {/* Medal rings */}
    <circle cx="80" cy="58" r="27" />
    <circle cx="80" cy="58" r="18" />
    {/* Star in the center */}
    <path d="M80 47l3.4 7.4 8.1 1.1-5.9 5.6 1.5 8L80 66l-7.1 4.1 1.5-8-5.9-5.6 8.1-1.1z" />
    {/* Ribbon tails */}
    <path d="M68 82l-8 40 14-8 6 14" />
    <path d="M92 82l8 40-14-8-6 14" />
    {/* Sparkle plus marks */}
    <path d="M30 34v12M24 40h12" />
    <path d="M128 28v12M122 34h12" />
  </Art>
);

/** Calendar with dotted days and a rising trend arrow. */
const CalendarArt = (
  <Art>
    {/* Calendar body and header */}
    <rect x="38" y="28" width="84" height="78" />
    <path d="M38 48h84" />
    {/* Hanger rings */}
    <path d="M54 20v16M106 20v16" />
    {/* Day dots */}
    {[62, 78, 94].map((cy) =>
      [52, 68, 84, 100].map((cx) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="currentColor" stroke="none" />
      )),
    )}
    {/* Trend arrow across the days */}
    <path d="M50 96l20-14 16 6 22-22" />
    <path d="M99 66h9v9" />
  </Art>
);

const CARDS = [
  { index: "01", title: "Start warming up right away", art: ProgressChartArt },
  { index: "02", title: "Build a steady sending history", art: MedalArt },
  { index: "03", title: "Track progress over time", art: CalendarArt },
];

/** Decorative curve, not live data. Coordinates are in a 100 x 100 box. */
const CURVE: [number, number][] = [
  [0, 97], [5, 96], [10, 94.500], [14, 91], [19, 85], [25, 80], [30, 76.500], [36, 70],
  [42, 66], [48, 59], [54, 55], [60, 48], [66, 43], [72, 36], [78, 32], [84, 24],
  [90, 19], [95, 12], [100, 7],
];
const LINE = CURVE.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

function ChartPanel() {
  return (
    <div
      className="relative flex min-h-[560px] flex-col overflow-hidden p-6"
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
      <div className={`${archivoNarrow.className} text-[11px] font-medium tracking-[0.16em] text-white uppercase`}>
        <p className="border-b border-dashed border-white/15 pb-8">Daily warmup volume</p>
        <p className="pt-8">Emails sent</p>
      </div>

      <div className="relative mt-10 mb-8 flex-1" aria-hidden>
        <div className="absolute inset-0 flex justify-between border-t border-dashed border-white/25">
          {Array.from({ length: 17 }, (_, i) => (
            <span key={i} className="relative w-px border-l border-dashed border-white/15">
              <span className="absolute -top-[2px] -left-[2px] size-[3px] bg-white/50" />
            </span>
          ))}
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <path d={LINE} fill="none" stroke="white" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* HTML marker, so it stays square when the chart stretches. */}
        <span className="absolute top-[7%] right-0 size-2 translate-x-1/2 -translate-y-1/2 bg-white" />
      </div>

      {/* Film grain over the gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`,
          backgroundSize: "180px 180px",
        }}
      />
    </div>
  );
}

export function WarmupFeatureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Mobile/tablet and reduced motion: no animation, final state only.
      if (reduce || window.innerWidth < 1024) {
        setTravel(2);
        return;
      }
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // Pinned travel: 0 when the tall section's top reaches the viewport top,
      // 1 when its bottom reaches the viewport bottom (pin ends). Below lg
      // there is no pin distance, so the final state applies immediately.
      const pinDistance = rect.height - vh;
      setTravel(pinDistance > 0 ? Math.min(1, Math.max(0, -rect.top / pinDistance)) : 1);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
  // While pinned: heading fills grey -> white first, then the cards and
  // chart rise into place, staggered behind it.
  const headerProgress = clamp01(travel / 0.3);
  const cardsProgress = clamp01((travel - 0.3) / 0.4);
  const chartProgress = clamp01((travel - 0.45) / 0.4);

  return (
    <section
      ref={sectionRef}
      id="warmup"
      aria-label="Domain warmup"
      className="relative scroll-mt-10 bg-white text-black dark:bg-[#05070D] dark:text-white lg:h-[160vh]"
    >
      {/* Outer vertical dotted pairs running the full section height, aligned
          with the grid edges and continuing into the verify-action section below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 bottom-[-40vh] z-30 [mask-image:linear-gradient(to_bottom,transparent_0%,black_35%,black_85%,transparent_100%)]"
      >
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

      {/* Sticky viewport: section stays pinned while scroll drives the
          heading fill and block reveals, then releases into normal scroll. */}
      <div className="overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
        <div className="mx-auto w-full max-w-[1860px] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28 lg:py-0">
        <div className="relative grid gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Dotted grid: paired verticals flanking the cards column (the outer
              pairs run at section level, above), single horizontal lines at the
              top and bottom of the grid */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
            {[
              "calc((100% - 64px) / 3 + 8px)",
              "calc((100% - 64px) / 3 + 32px)",
              "calc((200% - 128px) / 3 + 80px)",
              "calc((200% - 128px) / 3 + 104px)",
            ].map((left) => (
              <span
                key={left}
                className="absolute inset-y-0 w-px"
                style={{
                  left,
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, var(--dot-line) 0px, var(--dot-line) 2px, transparent 2px, transparent 8px)",
                }}
              />
            ))}
            {["top-0", "bottom-0"].map((pos) => (
              <span
                key={pos}
                className={`absolute inset-x-0 ${pos} h-px`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, var(--dot-line) 0px, var(--dot-line) 2px, transparent 2px, transparent 8px)",
                }}
              />
            ))}
          </div>
          {/* Left: heading + supporting copy */}
          <div className="relative flex flex-col md:col-span-2 lg:col-span-1">
            <h2 className="ml-8 py-8 font-[family-name:var(--font-manrope)] text-5xl leading-[1.05] font-medium tracking-tight xl:text-7xl">
              {/* Fill line by line: first line completes, then the second */}
              {[
                { text: "Warm up,", progress: clamp01(headerProgress * 2) },
                { text: "then scale.", progress: clamp01(headerProgress * 2 - 1) },
              ].map((line) => {
                const fill = `${line.progress * 100}%`;
                return (
                  <span
                    key={line.text}
                    className="block"
                    style={{
                      backgroundImage: `linear-gradient(90deg, var(--heading-fill) ${fill}, var(--heading-rest) ${fill})`,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    {line.text}
                  </span>
                );
              })}
            </h2>
          </div>

          {/* Middle: three stacked bento cards */}
          <ul
            className="grid grid-rows-3 gap-4 will-change-transform lg:-mr-12"
            style={{
              transform: `translateY(${(1 - cardsProgress) * 420}px)`,
            }}
          >
            {CARDS.map((card) => (
              <li
                key={card.index}
                className="relative min-h-[176px] overflow-hidden bg-[#F4F4F5] dark:bg-[#171717] p-6"
              >
                <span className="inline-flex items-center gap-1 bg-black px-1.5 py-1 font-mono text-[11px] leading-none text-white">
                  <span aria-hidden className="size-1 bg-white" />
                  {card.index}
                </span>
                <h3 className="relative mt-4 max-w-[55%] text-lg leading-snug font-medium tracking-tight">
                  {card.title}
                </h3>
                {card.art}
              </li>
            ))}
          </ul>

          {/* Right: gradient chart panel */}
          <div
            className="will-change-transform lg:mr-6 lg:ml-10"
            style={{
              transform: `translateY(${(1 - chartProgress) * 420}px)`,
            }}
          >
            <ChartPanel />
          </div>
        </div>
        </div>
        {/* Gradient masks: blocks fade in from below and out at the top
            instead of cutting hard at the pinned viewport edges. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden h-28 bg-gradient-to-b from-white to-transparent dark:from-[#05070D] lg:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-28 bg-gradient-to-t from-white to-transparent dark:from-[#05070D] lg:block"
        />
      </div>
    </section>
  );
}
