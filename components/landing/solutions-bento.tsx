"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useDarkTheme } from "@/lib/use-dark-theme";
import { useState, type CSSProperties, type ReactNode } from "react";
type SolutionCard = {
  title: string;
  description: string;
  hoverLabel: string;
  href: string;
  art: ReactNode;
  /** Position/scale of the cropped diagram inside the square */
  artClassName?: string;
};

/** Round caps + near-zero dash = evenly spaced true dots */
const DOTS = {
  stroke: "rgba(0,82,255,0.55)",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeDasharray: "0.1 4",
  vectorEffect: "non-scaling-stroke" as const,
};

/** Dotted box outlines, matching the placement blocks' texture */
const BOX_DOTS = {
  fill: "none",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeDasharray: "0.1 3.6",
  vectorEffect: "non-scaling-stroke" as const,
};

/** Moving parts ease up when their card is active */
const LIFT = "transition-transform duration-500 ease-out motion-reduce:transition-none";

type Point = [number, number];

/** Isometric projection: x runs down-right, y runs down-left, z runs up */
function iso(x: number, y: number, z = 0): Point {
  return [(x - y) * 0.866, (x + y) * 0.5 - z];
}

const line = (points: Point[]) => `M${points.map((p) => p.join(" ")).join("L")}`;

type BoxProps = { x: number; y: number; z?: number; w: number; h: number };

/** A dotted-outline box centred on (x, y); every visible edge is dotted. */
function Box({ x, y, z = 0, w, h }: BoxProps) {
  const dark = useDarkTheme();
  const a = w / 2;
  const top = z + h;
  const tN = iso(x - a, y - a, top);
  const tE = iso(x + a, y - a, top);
  const tS = iso(x + a, y + a, top);
  const tW = iso(x - a, y + a, top);
  const bE = iso(x + a, y - a, z);
  const bS = iso(x + a, y + a, z);
  const bW = iso(x - a, y + a, z);

  return (
    <g>
      {/* Opaque faces (card-grey) so stacked boxes behind never show through */}
      <path {...BOX_DOTS} fill={dark ? "#171717" : "#F4F4F5"} stroke="none" d={line([tW, tS, bS, bW])} />
      <path {...BOX_DOTS} fill={dark ? "#171717" : "#F4F4F5"} stroke="none" d={line([tS, tE, bE, bS])} />
      <path {...BOX_DOTS} fill={dark ? "#171717" : "#F4F4F5"} stroke="none" d={line([tW, tN, tE, tS])} />
      <path {...BOX_DOTS} stroke="rgba(0,82,255,0.55)" d={`${line([tE, bE, bS, bW, tW])}${line([tS, bS])}`} />
      {/* Back edges are dimmer, front edges of the top face catch the light */}
      <path {...BOX_DOTS} stroke="rgba(0,82,255,0.7)" d={line([tW, tN, tE])} />
      <path {...BOX_DOTS} stroke="rgba(0,82,255,1)" d={line([tW, tS, tE])} />
    </g>
  );
}

/** A shape drawn flat on a horizontal face; points are offsets from its centre */
function OnTop({ x, y, z, points }: { x: number; y: number; z: number; points: Point[] }) {
  return (
    <path
      {...BOX_DOTS}
      strokeWidth={1.5}
      stroke="rgba(0,82,255,1)"
      d={line(points.map(([dx, dy]) => iso(x + dx, y + dy, z)))}
    />
  );
}

function Art({ viewBox, children }: { viewBox: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} className="h-full w-full overflow-visible" aria-hidden>
      {children}
    </svg>
  );
}

/** Validator: one core linked to four checks (syntax, MX, disposable, catch-all) */
function ArtValidator() {
  const d = 84;
  const nodes: Point[] = [[-d, 0], [0, -d], [0, d], [d, 0]];

  return (
    <Art viewBox="-120 -90 240 170">
      {nodes.map(([x, y]) => (
        <path key={`${x}${y}`} {...DOTS} fill="none" d={line([iso(0, 0), iso(x, y)])} />
      ))}
      {/* Painted back to front */}
      <Box x={-d} y={0} w={30} h={20} />
      <Box x={0} y={-d} w={30} h={20} />
      <g className={`${LIFT} group-data-[active=true]:[transform:translateY(-8px)]`}>
        <Box x={0} y={0} w={44} h={44} />
        <OnTop x={0} y={0} z={44} points={[[-7, 7], [5, 9], [-2, -16]]} />
      </g>
      <Box x={0} y={d} w={30} h={20} />
      <Box x={d} y={0} w={30} h={20} />
    </Art>
  );
}

/** Warmup: five separate columns, each one a step taller */
function ArtWarmup() {
  return (
    <Art viewBox="-150 -110 300 140">
      {[14, 32, 50, 68, 86].map((h, i) => {
        // Moving +x and -y together shifts straight across the screen
        const d = (i - 2) * 35;
        return (
          <g
            key={h}
            className={`${LIFT} group-data-[active=true]:[transform:translateY(var(--lift))]`}
            style={{ "--lift": `${-3 * (i + 1)}px`, transitionDelay: `${i * 45}ms` } as CSSProperties}
          >
            <Box x={d} y={-d} w={30} h={h} />
          </g>
        );
      })}
    </Art>
  );
}

/** Placement: one send routed to primary, spam, or nowhere */
function ArtPlacement() {
  const trays: { sx: number; mark: Point[][] }[] = [
    { sx: -100, mark: [[[-6, 6], [4, 8], [-2, -14]]] },
    { sx: 0, mark: [[[-8, -8], [3, 3]], [[7, 7], [9, 9]]] },
    { sx: 100, mark: [[[-10, 0], [10, 0]], [[0, -10], [0, 10]]] },
  ];

  return (
    <Art viewBox="-148 -84 296 160">
      <Box x={-35} y={-35} z={0} w={34} h={20} />
      <path {...DOTS} fill="none" d="M0 -18V6M-100 6V-6H100V6" />
      {trays.map(({ sx, mark }) => {
        // Convert the horizontal screen position back to grid coordinates
        const x = sx / 1.732 + 40;
        const y = -sx / 1.732 + 40;
        return (
          <g key={sx} className={sx < 0 ? `${LIFT} group-data-[active=true]:[transform:translateY(-9px)]` : undefined}>
            <Box x={x} y={y} w={48} h={10} />
            {mark.map((points, i) => (
              <OnTop key={i} x={x} y={y} z={10} points={points} />
            ))}
          </g>
        );
      })}
    </Art>
  );
}

/** DMARC monitoring: layers of reports under a protected domain */
function ArtDmarcMonitoring() {
  return (
    <Art viewBox="-110 -112 220 180">
      <Box x={0} y={0} z={0} w={100} h={10} />
      <g className={`${LIFT} group-data-[active=true]:[transform:translateY(-7px)]`}>
        <Box x={0} y={0} z={24} w={100} h={10} />
      </g>
      <g className={`${LIFT} group-data-[active=true]:[transform:translateY(-14px)]`}>
        <Box x={0} y={0} z={48} w={100} h={10} />
        {/* Shield with a check lying on the top layer */}
        <OnTop x={0} y={0} z={58} points={[[-18, -20], [18, -20], [18, 4], [0, 22], [-18, 4], [-18, -20]]} />
        <OnTop x={0} y={0} z={58} points={[[-7, 6], [5, 9], [-2, -15]]} />
      </g>
    </Art>
  );
}

const SOLUTIONS: SolutionCard[] = [
  {
    title: "Email Validator",
    description:
      "Check syntax, mail-server records, disposable status, and catch-all behavior before adding addresses to a list.",
    hoverLabel: "Check a list",
    href: "/products/validator",
    art: <ArtValidator />,
    artClassName: "top-[42%] left-[32%] h-[118%] w-[118%]",
  },
  {
    title: "Domain Warmup",
    description:
      "Ramp up sending volume gradually so providers see a steady, consistent sending history.",
    hoverLabel: "Start warmup",
    href: "/products/warmup",
    art: <ArtWarmup />,
    // Higher in the card so the ramp isn't clipped at the bottom
    artClassName: "top-[18%] left-[6%] h-[115%] w-[125%]",
  },
  {
    title: "Inbox Placement",
    description:
      "See whether your messages land in the inbox, a secondary tab, or spam. Results aren't available in the demo yet.",
    hoverLabel: "Run a placement test",
    href: "/products/checker",
    art: <ArtPlacement />,
    // Shift up so trays and marks stay in frame
    artClassName: "top-[16%] left-[8%] h-[118%] w-[124%]",
  },
  {
    title: "DMARC Monitoring",
    description:
      "Track DMARC reports to spot spoofing, failed alignment, and unauthorized senders using your domain.",
    hoverLabel: "Monitor your domain",
    href: "#placement",
    art: <ArtDmarcMonitoring />,
    artClassName: "top-[40%] left-[28%] h-[120%] w-[120%]",
  },
];

export function SolutionsBento() {
  const [activeTitle, setActiveTitle] = useState<string | null>(null);

  return (
    <div className="mx-6 mt-10 grid gap-0.5 md:mt-12 md:grid-cols-4 md:gap-[3px]">
      {SOLUTIONS.map((item) => {
        const active = activeTitle === item.title;
        const isSoon = item.title === "DMARC Monitoring";

        return (
          <article
            key={item.title}
            data-active={active ? "true" : undefined}
            tabIndex={0}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActiveTitle(item.title);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setActiveTitle(null);
            }}
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a")) return;
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
              setActiveTitle((current) => (current === item.title ? null : item.title));
            }}
            onPointerMove={(event) => {
              const card = event.currentTarget;
              const box = card.getBoundingClientRect();
              card.style.setProperty("--mx", `${event.clientX - box.left}px`);
              card.style.setProperty("--my", `${event.clientY - box.top}px`);
            }}
            onFocus={() => setActiveTitle(item.title)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setActiveTitle(null);
              }
            }}
            className={`group relative isolate flex aspect-square flex-col overflow-hidden p-5 sm:p-6 ${
              isSoon
                ? "bg-[#EAF1FF] dark:bg-[#01040d]"
                : "bg-[#F4F4F5] dark:bg-[#171717] group-data-[active=true]:shadow-[0_0_28px_rgba(0,82,255,0.25)]"
            }`}
          >
            {/* Light that follows the pointer */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(18rem_circle_at_var(--mx,30%)_var(--my,20%),rgba(0,82,255,0.28),transparent_70%)] opacity-0 transition-opacity duration-500 group-data-[active=true]:opacity-100"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {/* Fine dotted backdrop behind the artwork — Available Soon card only */}
              {isSoon ? (
                <div
                  className="absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(0,82,255,0.20) 1px, transparent 1.4px)",
                    backgroundSize: "10px 10px",
                  }}
                />
              ) : null}
              <div className={`absolute ${isSoon ? "opacity-25" : "opacity-90"} ${item.artClassName}`}>
                {item.art}
              </div>
            </div>

            {isSoon ? (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-manrope)] text-xl font-medium tracking-tight text-black dark:text-white">
                  Available Soon
                </span>
              </div>
            ) : null}

            <div className={`relative z-10 flex min-h-0 flex-1 flex-col ${isSoon ? "opacity-35" : ""}`}>
              <p className="font-[family-name:var(--font-manrope)] text-lg font-medium tracking-tight text-black dark:text-white sm:text-xl">
                {item.title}
              </p>
              <p className="mt-3 max-w-[13.5rem] pb-14 text-sm leading-relaxed text-black/60 dark:text-white/60 sm:max-w-[14.5rem]">
                {item.description}
              </p>
            </div>

            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-3 items-end justify-between bg-gradient-to-t from-[#F4F4F5] via-[#F4F4F5]/85 dark:from-[#171717] dark:via-[#171717]/85 to-transparent px-5 pt-10 pb-5 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-active:translate-y-0 group-active:opacity-100 group-data-[active=true]:translate-y-0 group-data-[active=true]:opacity-100 sm:px-6 sm:pb-6 ${isSoon ? "hidden" : ""}`}
            >
              <p className="pr-16 text-sm font-medium text-black dark:text-white">{item.hoverLabel}</p>
            </div>

            {!isSoon ? (
              <Link
                href={item.href}
                aria-label={`Learn more about ${item.title}`}
                className="absolute right-0 bottom-0 z-20 inline-flex size-[3.375rem] items-center justify-center bg-[#0052ff] text-[#000000] transition-colors duration-300 hover:bg-[#0052ff] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
              >
                <ArrowRight className="size-8 -rotate-45 text-white" strokeWidth={1.25} aria-hidden />
              </Link>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
