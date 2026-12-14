"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;
const CUT =
  "polygon(0 0, 100% 0, 100% calc(100% - 3rem), calc(100% - 3rem) 100%, 0 100%)";

/** Fine dotted field over solid fill */
const DOT_FIELD =
  "radial-gradient(circle, rgba(255,255,255,0.14) 0.65px, transparent 0.75px)";
const DOT_FIELD_ON_BLUE =
  "radial-gradient(circle, rgba(0,0,0,0.22) 0.65px, transparent 0.75px)";
const DOT_SIZE = "7px 7px";

type Stage = "upload" | "check" | "export";

const STEPS = [
  { n: "01", title: "Upload your list", stage: "upload" as Stage },
  { n: "02", title: "Every address is checked", stage: "check" as Stage },
  { n: "03", title: "Export the valid ones", stage: "export" as Stage },
] as const;

/* -------------------------------------------------------------------------- */
/*  Isometric — dotted edges, matching SolutionsBento                          */
/* -------------------------------------------------------------------------- */

type Point = [number, number];

const DOTS = {
  stroke: "rgba(255,255,255,0.42)",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeDasharray: "0.1 3.6",
  vectorEffect: "non-scaling-stroke" as const,
};

function iso(x: number, y: number, z = 0): Point {
  return [(x - y) * 0.866, (x + y) * 0.5 - z];
}

const line = (pts: Point[]) => `M${pts.map((p) => p.join(" ")).join("L")}`;
const poly = (pts: Point[]) => `${line(pts)}Z`;

type GlyphName = "mail" | "tick" | "cross" | "question" | "trash" | "download";

const GLYPHS: Record<GlyphName, Point[][]> = {
  mail: [
    [
      [-7, -5],
      [7, -5],
      [7, 5],
      [-7, 5],
      [-7, -5],
    ],
    [
      [-7, -5],
      [0, 1],
      [7, -5],
    ],
  ],
  tick: [
    [
      [-5, 0],
      [-1.5, 4],
      [6, -5],
    ],
  ],
  cross: [
    [
      [-4, -4],
      [4, 4],
    ],
    [
      [4, -4],
      [-4, 4],
    ],
  ],
  question: [
    [
      [-3, -3],
      [-3, -5],
      [3, -5],
      [3, -1],
      [0, 1],
      [0, 2],
    ],
    [
      [-0.6, 3.8],
      [0.6, 3.8],
      [0.6, 5],
      [-0.6, 5],
      [-0.6, 3.8],
    ],
  ],
  trash: [
    [
      [-5, -3],
      [5, -3],
    ],
    [
      [-1.5, -3],
      [-1.5, -5],
      [1.5, -5],
      [1.5, -3],
    ],
    [
      [-4, -3],
      [-3.5, 5],
      [3.5, 5],
      [4, -3],
    ],
  ],
  download: [
    [
      [0, -5],
      [0, 3],
    ],
    [
      [-4, -1],
      [0, 3],
      [4, -1],
    ],
    [
      [-6, 6],
      [6, 6],
    ],
  ],
};

function Glyph({
  name,
  x,
  y,
  z,
  scale,
}: {
  name: GlyphName;
  x: number;
  y: number;
  z: number;
  scale: number;
}) {
  return (
    <g
      {...DOTS}
      // Drawn on the white faces, so the glyph needs a dark blue line.
      stroke="rgba(0,45,155,0.95)"
      strokeDasharray="0.1 2.6"
      fill="none"
    >
      {GLYPHS[name].map((seg, i) => (
        <path
          key={i}
          d={line(seg.map(([dx, dy]) => iso(x + dx * scale, y + dy * scale, z)))}
        />
      ))}
    </g>
  );
}

type Item = {
  key: string;
  x: number;
  y: number;
  z?: number;
  w: number;
  d?: number;
  h: number;
  accent?: boolean;
  glyph?: GlyphName;
  glyphScale?: number;
  stage: Stage;
};

/** Dotted isometric block — solid white faces that read against the blue field. */
function Block({
  x,
  y,
  z = 0,
  w,
  d = w,
  h,
  accent = false,
  glyph,
  glyphScale = 1,
  lit = false,
}: Item & { lit?: boolean }) {
  const a = w / 2;
  const b = d / 2;
  const top = z + h;

  const N = iso(x - a, y - b, top);
  const E = iso(x + a, y - b, top);
  const S = iso(x + a, y + b, top);
  const W = iso(x - a, y + b, top);
  const bW = iso(x - a, y + b, z);
  const bS = iso(x + a, y + b, z);
  const bE = iso(x + a, y - b, z);

  // White faces so the blocks read against the #0052ff field. Accent blocks and
  // blocks in the active stage run fully opaque; the rest sit slightly back.
  const fill = lit || accent ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.88)";
  // Dark-blue edges keep the shapes legible where two white faces meet.
  const stroke = lit ? "rgba(0,28,110,1)" : "rgba(0,45,155,0.85)";

  return (
    <g {...DOTS} stroke={stroke} style={{ transition: "opacity 0.25s ease" }}>
      <path fill={fill} d={poly([W, S, bS, bW])} style={{ transition: "fill 0.25s ease" }} />
      <path fill="none" d={`${line([W, S, bS, bW])}`} />
      <path fill={fill} d={poly([S, E, bE, bS])} style={{ transition: "fill 0.25s ease" }} />
      <path fill="none" d={`${line([S, E, bE, bS])}`} />
      <path fill={fill} d={poly([N, E, S, W])} style={{ transition: "fill 0.25s ease" }} />
      <path fill="none" d={`${line([N, E, S, W, N])}`} />
      {glyph ? <Glyph name={glyph} x={x} y={y} z={top} scale={glyphScale} /> : null}
    </g>
  );
}

function PlateLine({
  from,
  to,
  flow = false,
  animate,
  delay = 0,
}: {
  from: [number, number];
  to: [number, number];
  flow?: boolean;
  animate: boolean;
  delay?: number;
}) {
  const a = iso(from[0], from[1], 0.5);
  const b = iso(to[0], to[1], 0.5);
  const d = `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;

  if (!flow) {
    return <path {...DOTS} fill="none" d={d} stroke="rgba(255,255,255,0.35)" />;
  }

  return (
    <g>
      <path {...DOTS} fill="none" d={d} stroke="rgba(255,255,255,0.4)" />
      {animate ? (
        <motion.path
          {...DOTS}
          fill="none"
          d={d}
          stroke="rgba(255,255,255,0.95)"
          strokeDasharray="0.1 4.2"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: [0, -36] }}
          transition={{ duration: 1.6, ease: "linear", repeat: Infinity, delay }}
        />
      ) : (
        <path
          {...DOTS}
          fill="none"
          d={d}
          stroke="rgba(255,255,255,0.7)"
          strokeDasharray="0.1 4.2"
        />
      )}
    </g>
  );
}

function PipelineScene({
  animate,
  activeStage,
}: {
  animate: boolean;
  activeStage: Stage | null;
}) {
  const items = (
    [
      { key: "in-0", x: -150, y: 0, z: 0, w: 46, h: 8, stage: "upload" },
      { key: "in-1", x: -150, y: 0, z: 12, w: 46, h: 8, stage: "upload" },
      {
        key: "in-2",
        x: -150,
        y: 0,
        z: 24,
        w: 46,
        h: 8,
        glyph: "mail",
        glyphScale: 1.2,
        stage: "upload",
      },
      { key: "core-base", x: 0, y: 0, z: 0, w: 84, h: 6, stage: "check" },
      {
        key: "core",
        x: 0,
        y: 0,
        z: 6,
        w: 54,
        h: 54,
        accent: true,
        glyph: "tick",
        glyphScale: 2.2,
        stage: "check",
      },
      {
        key: "s-invalid",
        x: -45,
        y: -85,
        w: 28,
        h: 14,
        glyph: "cross",
        glyphScale: 1.2,
        stage: "check",
      },
      {
        key: "s-valid",
        x: 45,
        y: -85,
        w: 28,
        h: 14,
        accent: true,
        glyph: "tick",
        glyphScale: 1.2,
        stage: "check",
      },
      {
        key: "s-unknown",
        x: -45,
        y: 85,
        w: 28,
        h: 14,
        glyph: "question",
        glyphScale: 1.2,
        stage: "check",
      },
      {
        key: "s-disposable",
        x: 45,
        y: 85,
        w: 28,
        h: 14,
        glyph: "trash",
        glyphScale: 1.2,
        stage: "check",
      },
      { key: "out-base", x: 150, y: 0, z: 0, w: 62, h: 6, stage: "export" },
      {
        key: "out",
        x: 150,
        y: 0,
        z: 6,
        w: 44,
        h: 26,
        glyph: "download",
        glyphScale: 1.6,
        stage: "export",
      },
    ] satisfies Item[]
  ).sort((a, b) => a.x + a.y - (b.x + b.y) || (a.z ?? 0) - (b.z ?? 0));

  return (
    <svg
      viewBox="-230 -166 460 288"
      className="h-full w-full"
      role="img"
      aria-label="Email list flows from upload, through a validation core, to a clean export"
    >
      <PlateLine flow animate={animate} from={[-126, 0]} to={[-42, 0]} />
      <PlateLine flow animate={animate} from={[42, 0]} to={[119, 0]} delay={0.5} />
      <PlateLine from={[0, 0]} to={[-45, -85]} animate={animate} />
      <PlateLine from={[0, 0]} to={[45, -85]} animate={animate} />
      <PlateLine from={[0, 0]} to={[-45, 85]} animate={animate} />
      <PlateLine from={[0, 0]} to={[45, 85]} animate={animate} />

      {items.map((it) => (
        <Block {...it} key={it.key} lit={activeStage === it.stage} />
      ))}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function ValidateStepsSection() {
  const reduce = useReducedMotion();
  const [activeStage, setActiveStage] = useState<Stage | null>(null);

  const fadeUp = (delay = 0, y = 16) => ({
    initial: reduce ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.55, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section
      id="validate-flow"
      aria-label="Validate email lists"
      className="scroll-mt-20 bg-[#05070D]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 md:px-10 md:py-28">
        <motion.h2
          className="max-w-3xl font-[family-name:var(--font-manrope)] text-[2.5rem] font-medium leading-[1.03] tracking-tight text-pretty text-white sm:text-5xl md:text-[3.5rem]"
          {...fadeUp()}
        >
          Process Emails in 1 Click
        </motion.h2>

        <div className="mt-12 grid gap-3.5 md:mt-16 md:grid-cols-12 md:gap-x-5 md:gap-y-[3px]">
          <ol className="flex flex-col gap-[3px] md:col-span-5">
            {STEPS.map((step, i) => {
              const active = activeStage === step.stage;
              return (
                <motion.li
                  key={step.n}
                  className="group relative flex min-h-[7.25rem] flex-1 cursor-pointer items-center overflow-hidden transition-colors duration-300 sm:min-h-[8.5rem]"
                  style={{
                    clipPath: CUT,
                    backgroundColor: active ? "#0052ff" : "#000000",
                    backgroundImage: active ? DOT_FIELD_ON_BLUE : DOT_FIELD,
                    backgroundSize: DOT_SIZE,
                  }}
                  onMouseEnter={() => setActiveStage(step.stage)}
                  onMouseLeave={() => setActiveStage(null)}
                  onFocus={() => setActiveStage(step.stage)}
                  onBlur={() => setActiveStage(null)}
                  tabIndex={0}
                  {...fadeUp(0.08 * i, 12)}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-0 z-0 w-[1.15em] -translate-x-[28%] -translate-y-1/2 select-none overflow-hidden font-[family-name:var(--font-overused-grotesk)] text-[6.5rem] leading-none font-extralight tracking-tighter text-transparent sm:text-[8rem]"
                    style={{
                      WebkitTextStroke: active
                        ? "1.5px rgba(255,255,255,0.6)"
                        : "1.5px rgba(255,255,255,0.22)",
                    }}
                  >
                    {step.n}
                  </span>
                  <h3
                    className="relative z-10 max-w-[18ch] pl-[4.75rem] text-[1.65rem] leading-tight font-medium tracking-tight sm:pl-[5.75rem] sm:text-[2rem] md:text-[2.15rem]"
                    style={{ color: active ? "#FFFFFF" : "#9a9a9a" }}
                  >
                    {step.title}
                  </h3>
                </motion.li>
              );
            })}
          </ol>

          <motion.div
            className="relative overflow-hidden md:col-span-7"
            style={{
              clipPath: CUT,
              backgroundColor: "#0052ff",
              backgroundImage: DOT_FIELD_ON_BLUE,
              backgroundSize: DOT_SIZE,
            }}
            {...fadeUp(0.15, 20)}
          >
            <div className="aspect-[620/390] h-full w-full px-2 py-2 sm:px-4">
              <PipelineScene animate={!reduce} activeStage={activeStage} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
