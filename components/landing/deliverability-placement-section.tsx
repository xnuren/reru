"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const DOT_FIELD =
  "radial-gradient(circle, rgba(0,0,0,0.14) 0.65px, transparent 0.75px)";
const DOT_SIZE = "7px 7px";
const CUT =
  "polygon(0 0, 100% 0, 100% calc(100% - 6rem), calc(100% - 6rem) 100%, 0 100%)";
const EASE = [0.22, 1, 0.36, 1] as const;

type Placement = "Inbox" | "Promotions" | "Spam";

type FloatCard = {
  id: string;
  placement: Placement;
};

/** Parallel rails: above / center / below the main slant */
const RAIL_COUNT = 3;
/** Blocks per rail */
const SLOTS_PER_RAIL = 15;
/** Along-rail spacing between blocks (keeps density fixed) */
const BLOCK_SPACING_PX = 150;
/** Pixel gap between parallel rails (perpendicular to motion) */
const RAIL_GAP_PX = 170;

const TRAVEL_S = 100;
const STAGGER_S = TRAVEL_S / SLOTS_PER_RAIL;

const POOL: Placement[] = [
  "Inbox",
  "Promotions",
  "Spam",
  "Inbox",
  "Promotions",
  "Spam",
  "Inbox",
  "Spam",
  "Promotions",
  "Inbox",
  "Promotions",
  "Spam",
  "Spam",
  "Inbox",
  "Promotions",
  "Inbox",
];

/** Round caps + near-zero dash = evenly spaced true dots (PipelineScene style) */
const DOTS = {
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeDasharray: "0.1 3.6",
  vectorEffect: "non-scaling-stroke" as const,
};

/** Dotted outlines only — no face fills. Promotions reads blue, the rest black. */
const OUTLINE: Record<Placement, string> = {
  Inbox: "rgba(0,0,0,0.5)",
  Promotions: "rgba(0,82,255,0.7)",
  Spam: "rgba(0,0,0,0.5)",
};

const OUTLINE_LIT: Record<Placement, string> = {
  Inbox: "rgba(0,0,0,0.9)",
  Promotions: "rgba(0,82,255,1)",
  Spam: "rgba(0,0,0,0.9)",
};

function poolCard(poolIndex: number): FloatCard {
  const placement = POOL[((poolIndex % POOL.length) + POOL.length) % POOL.length];
  return {
    id: `b${poolIndex}`,
    placement,
  };
}

type Point = [number, number];

function iso(x: number, y: number, z = 0): Point {
  return [(x - y) * 0.866, (x + y) * 0.5 - z];
}

/** Motion along iso +X edge */
const RAIL_DIR = (() => {
  const a = iso(1, 0, 0);
  const len = Math.hypot(a[0], a[1]) || 1;
  return { x: a[0] / len, y: a[1] / len };
})();

/** Perpendicular offset for parallel rails above / below */
const RAIL_PERP = { x: -RAIL_DIR.y, y: RAIL_DIR.x };

const line = (pts: Point[]) =>
  `M${pts.map((p) => p.join(",")).join("L")}`;

const CUBOID = {
  w: 108,
  d: 156,
  h: 18,
} as const;

const CUBOID_BOX_W = 260;

function cuboidLeftAnchor() {
  const { w, d, h } = CUBOID;
  const a = w / 2;
  const b = d / 2;
  const corners = [
    iso(-a, -b, h),
    iso(a, -b, h),
    iso(a, b, h),
    iso(-a, b, h),
    iso(-a, -b, 0),
    iso(a, -b, 0),
    iso(a, b, 0),
    iso(-a, b, 0),
  ];
  const pad = 8;
  const minX = Math.min(...corners.map((p) => p[0])) - pad;
  const minY = Math.min(...corners.map((p) => p[1])) - pad;
  const maxX = Math.max(...corners.map((p) => p[0])) + pad;
  const maxY = Math.max(...corners.map((p) => p[1])) + pad;
  const vbW = maxX - minX;
  const vbH = maxY - minY;
  const boxH = CUBOID_BOX_W * (vbH / vbW);
  const tW = iso(-a, b, h);
  return {
    x: ((tW[0] - minX) / vbW) * CUBOID_BOX_W,
    y: ((tW[1] - minY) / vbH) * boxH,
    boxW: CUBOID_BOX_W,
    boxH,
  };
}

const LEFT_ANCHOR = cuboidLeftAnchor();

function slotState(elapsed: number, rail: number, slot: number) {
  // Even phase so rails stay filled from the first frame
  const railDelay = rail * (STAGGER_S * 0.35);
  const phase = slot * STAGGER_S + railDelay;
  const local = elapsed + phase;
  const lap = Math.floor(local / TRAVEL_S);
  const t = (local % TRAVEL_S) / TRAVEL_S;
  const card = poolCard(lap * SLOTS_PER_RAIL * RAIL_COUNT + rail * SLOTS_PER_RAIL + slot);
  return { t, card };
}

function PlacementBlock({
  placement,
  lit,
}: {
  placement: Placement;
  lit?: boolean;
}) {
  const stroke = lit ? OUTLINE_LIT[placement] : OUTLINE[placement];

  const { w, d, h } = CUBOID;
  const a = w / 2;
  const b = d / 2;
  const topZ = h;

  const tN = iso(-a, -b, topZ);
  const tE = iso(a, -b, topZ);
  const tS = iso(a, b, topZ);
  const tW = iso(-a, b, topZ);

  const bN = iso(-a, -b, 0);
  const bE = iso(a, -b, 0);
  const bS = iso(a, b, 0);
  const bW = iso(-a, b, 0);

  const vbPad = 8;
  const all = [tN, tE, tS, tW, bN, bE, bS, bW];
  const vbMinX = Math.min(...all.map((p) => p[0])) - vbPad;
  const vbMinY = Math.min(...all.map((p) => p[1])) - vbPad;
  const vbW = Math.max(...all.map((p) => p[0])) + vbPad - vbMinX;
  const vbH = Math.max(...all.map((p) => p[1])) + vbPad - vbMinY;

  const { boxW, boxH } = LEFT_ANCHOR;

  return (
    <div
      className="relative shrink-0 transition-[filter] duration-200"
      style={{
        width: boxW,
        height: boxH,
        filter: lit ? "brightness(1.15)" : undefined,
      }}
    >
      <svg
        viewBox={`${vbMinX} ${vbMinY} ${vbW} ${vbH}`}
        width={boxW}
        height={boxH}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 block"
        aria-hidden
      >
        <g {...DOTS} stroke={stroke}>
          <path fill="none" d={line([tW, tS, bS, bW])} />
          <path fill="none" d={line([tW, bW])} />
          <path fill="none" d={line([tS, tE, bE, bS])} />
          <path fill="none" d={line([tN, tE, tS, tW, tN])} />
        </g>
      </svg>
    </div>
  );
}

function useElapsed(running: boolean, paused: boolean) {
  const [elapsed, setElapsed] = useState(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const accRef = useRef(0);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current == null) lastRef.current = now;
      if (!pausedRef.current) {
        accRef.current += (now - lastRef.current) / 1000;
        setElapsed(accRef.current);
      }
      lastRef.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  return elapsed;
}

export function DeliverabilityPlacementSection() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const running = !reduce && inView;
  const paused = hoveredKey != null;
  const elapsed = useElapsed(running, paused);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState({ w: 1100, h: 680 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setInView(true);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setStage({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Off-stage enter/exit; path length locked to 15 × spacing so gaps stay tight
  const clear = Math.max(LEFT_ANCHOR.boxW, LEFT_ANCHOR.boxH) * 0.95;
  const startX = -RAIL_DIR.x * clear - LEFT_ANCHOR.boxW * 0.2;
  const startY = -RAIL_DIR.y * clear - LEFT_ANCHOR.boxH * 0.25;
  const pathLen = SLOTS_PER_RAIL * BLOCK_SPACING_PX;

  // Rail offsets: -1 above, 0 center, +1 below
  const railOffsets = [-1, 0, 1].map((i) => i * RAIL_GAP_PX);

  return (
    <section
      ref={sectionRef}
      id="placement"
      aria-label="Deliverability placement"
      className="scroll-mt-20 bg-[#05070D]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 md:px-10 md:py-28">
        <div
          className="relative min-h-[560px] overflow-hidden md:min-h-[680px]"
          style={{
            clipPath: CUT,
            backgroundColor: "#FFFFFF",
            backgroundImage: DOT_FIELD,
            backgroundSize: DOT_SIZE,
          }}
        >
          <div ref={stageRef} className="absolute inset-0 overflow-hidden">
            {railOffsets.map((railOffset, rail) =>
              Array.from({ length: SLOTS_PER_RAIL }, (_, slot) => {
                const key = `rail-${rail}-slot-${slot}`;
                const { t, card } = slotState(elapsed, rail, slot);
                // Alternate direction per rail vs neighbors
                const progress = rail % 2 === 0 ? t : 1 - t;
                const dist = progress * pathLen;
                const x =
                  startX +
                  RAIL_DIR.x * dist +
                  RAIL_PERP.x * railOffset;
                const y =
                  startY +
                  RAIL_DIR.y * dist +
                  RAIL_PERP.y * railOffset;
                const lit = hoveredKey === key;
                return (
                  <div
                    key={key}
                    className="absolute cursor-pointer"
                    style={{
                      left: x,
                      top: y,
                      transform: `translate(-${LEFT_ANCHOR.x}px, -${LEFT_ANCHOR.y}px)`,
                      zIndex: lit ? 40 : 1 + rail + Math.round(t * 12),
                    }}
                    onMouseEnter={() => setHoveredKey(key)}
                    onMouseLeave={() => setHoveredKey(null)}
                  >
                    <PlacementBlock
                      placement={card.placement}
                      lit={lit}
                    />
                  </div>
                );
              }),
            )}
          </div>

          <motion.div
            className="absolute left-0 bottom-0 z-20 flex w-[min(100%,28rem)] flex-col justify-end px-6 py-7 sm:w-[min(58%,40rem)] sm:px-8 sm:py-9 md:min-h-[38%]"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <h2 className="text-left text-4xl leading-[1.05] font-medium tracking-tight text-pretty text-[#0052ff] sm:text-6xl md:text-7xl">
              Deliverability Placement
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#0052ff]/65 sm:text-lg md:text-xl">
              View Your Results in the real time
            </p>
          </motion.div>

          <motion.div
            className="absolute top-0 right-0 z-20 flex justify-end px-6 py-7 sm:px-8 sm:py-9 md:top-auto md:bottom-0 md:pb-14"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
          >
            <div className="flex flex-col items-start text-left">
              <p className="font-[family-name:var(--font-heming)] text-[5.5rem] leading-none font-extralight tracking-tighter text-[#0052ff] sm:text-[7rem] md:text-[8.5rem]">
                91%
              </p>
              <p className="-mt-1 whitespace-nowrap text-[15px] leading-none text-[#0052ff] sm:text-base">
                Emails Delivered to Inbox
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
