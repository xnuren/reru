"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

/**
 * Hairline "Trays" figure (see trays.js / hairline-trays.html), ported to React
 * for the spam-check panel: five shallow inbox trays holding envelopes. The
 * tray under the pointer stands proud and lifts while its neighbours part,
 * staggered out from it on the 700ms lift curve (.32,.72,0,1). Hit testing
 * uses the trays' resting centres, never the moving pose. The middle tray's
 * envelope carries the bright mark at rest and gives it up to the chosen tray.
 */
const NAMES: ReadonlyArray<readonly [string, string]> = [
  ["gmail", "inbox"],
  ["yahoo", "spam"],
  ["outlook", "inbox"],
  ["proton", "inbox"],
  ["aol", "spam"],
];
const W = 52,
  D = 64,
  G = 10,
  WALL = 10,
  LIFT = 14,
  IN = 7,
  S = 1.18,
  STAG = 40;
const N = NAMES.length;
const X0 = 0,
  X1 = N * W + (N - 1) * G,
  Y0 = 0,
  Y1 = D;
const REST_Z = [0, 3, 5, 3, 0];
const REST_I = 2;
const BLUE = "#0052FF";

type Pt = [number, number];

/** Isometric projection (camera 45 / 0.5), with the fit offset baked in. */
function projRaw(x: number, y: number, z: number): Pt {
  return [(x - y) * 0.8660254 * S, ((x + y) * 0.5 - z) * S];
}
const FIT_MIN = (() => {
  const pts = [
    [X0 - 12, Y0 - 14, 0],
    [X1 + 22, Y1 + 14, 0],
    [X0 - 12, Y0 - 14, WALL + 5 + LIFT],
    [X1 + 22, Y0 - 14, WALL + 5 + LIFT],
  ].map((p) => projRaw(p[0], p[1], p[2]));
  return {
    ox: 200 - (Math.min(...pts.map((p) => p[0])) + Math.max(...pts.map((p) => p[0]))) / 2,
    oy: 166 - (Math.min(...pts.map((p) => p[1])) + Math.max(...pts.map((p) => p[1]))) / 2,
  };
})();
const P = (x: number, y: number, z: number): Pt => {
  const [sx, sy] = projRaw(x, y, z);
  return [sx + FIT_MIN.ox, sy + FIT_MIN.oy];
};

/** Rounded-rectangle ring in world XY, sampled around its corners. */
function rrect(x0: number, y0: number, x1: number, y1: number, r: number, steps = 4): Pt[] {
  const rr = Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2);
  const corners: Array<[number, number, number, number]> = [
    [x1 - rr, y0 + rr, -90, 0],
    [x1 - rr, y1 - rr, 0, 90],
    [x0 + rr, y1 - rr, 90, 180],
    [x0 + rr, y0 + rr, 180, 270],
  ];
  const pts: Pt[] = [];
  for (const [cx, cy, a0, a1] of corners) {
    for (let k = 0; k <= steps; k++) {
      const a = ((a0 + ((a1 - a0) * k) / steps) * Math.PI) / 180;
      pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
  }
  return pts;
}

function hull(points: Pt[]): Pt[] {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Pt[] = [],
    upper: Pt[] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return [...lower, ...upper];
}

const pathOf = (pts: Pt[], close: boolean) =>
  pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("") + (close ? "Z" : "");

/** The lift curve, cubic-bezier(.32,.72,0,1), solved by bisection. */
function easeLift(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let lo = 0,
    hi = 1,
    u = t;
  for (let k = 0; k < 24; k++) {
    u = (lo + hi) / 2;
    const x = 3 * (1 - u) * (1 - u) * u * 0.32 + u * u * u;
    if (x < t) lo = u;
    else hi = u;
  }
  return 3 * (1 - u) * (1 - u) * u * 0.72 + 3 * (1 - u) * u * u + u * u * u;
}

const part = (d: number) => (d === 1 ? 10 : d === 2 ? 5 : 2);

/** Per-tray static rings (world XY). */
const RINGS = NAMES.map((_, i) => {
  const x0 = i * (W + G),
    x1 = x0 + W;
  return {
    x0,
    x1,
    tray: rrect(x0, Y0, x1, Y1, 6),
    trayIn: rrect(x0 + 2.2, Y0 + 2.2, x1 - 2.2, Y1 - 2.2, 3.8),
    env: rrect(x0 + IN, Y0 + IN, x1 - IN, Y1 - IN, 3),
    envIn: rrect(x0 + IN + 1.2, Y0 + IN + 1.2, x1 - IN - 1.2, Y1 - IN - 1.2, 1.8),
  };
});
const CENTRES = RINGS.map((r, i) => P((r.x0 + r.x1) / 2, (Y0 + Y1) / 2, REST_Z[i] + WALL)[0]);

export function SpamTraysFigure() {
  const [active, setActive] = useState(-1);
  const [pos, setPos] = useState(() => REST_Z.map((z) => ({ x: 0, z })));
  const posRef = useRef(REST_Z.map((z) => ({ x: 0, z })));
  const prevActive = useRef(-1);

  const activeRef = useRef(-1);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  /** Tween every tray to the pose for `next` (-1 = rest), staggered out from the picked (or let-go) tray. */
  function animateTo(next: number) {
    const targets = REST_Z.map((rz, i) => ({
      x: next < 0 || i === next ? 0 : (i < next ? -1 : 1) * part(Math.abs(i - next)),
      z: rz + (i === next ? LIFT : 0),
    }));
    const from = posRef.current.map((p) => ({ ...p }));
    const origin = next >= 0 ? next : prevActive.current;
    prevActive.current = next;
    cancelAnimationFrame(rafRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      posRef.current = targets;
      setPos(targets);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      let done = true;
      const nextPos = targets.map((tg, i) => {
        const t = Math.min(1, Math.max(0, (now - start - Math.abs(i - origin) * STAG) / 700));
        if (t < 1) done = false;
        const e = easeLift(t);
        return { x: from[i].x + (tg.x - from[i].x) * e, z: from[i].z + (tg.z - from[i].z) * e };
      });
      posRef.current = nextPos;
      setPos(nextPos);
      if (!done) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }

  function choose(next: number) {
    if (next === activeRef.current) return;
    activeRef.current = next;
    setActive(next);
    animateTo(next);
  }

  /** Hit test on the resting pose only (rule 01): ground point inside the row, nearest rest centre by screen x. */
  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const sx = ((event.clientX - rect.left) / rect.width) * 400;
    const sy = ((event.clientY - rect.top) / rect.height) * 320;
    const dx = (sx - FIT_MIN.ox) / (0.8660254 * S);
    const dy = (sy - FIT_MIN.oy) / (0.5 * S);
    const gx = (dx + dy) / 2,
      gy = (dy - dx) / 2;
    if (gx < X0 - 8 || gx > X1 + 8 || gy < Y0 - 12 || gy > Y1 + 12) {
      choose(-1);
      return;
    }
    let best = 0;
    CENTRES.forEach((cx, i) => {
      if (Math.abs(sx - cx) < Math.abs(sx - CENTRES[best])) best = i;
    });
    choose(best);
  };

  return (
    <div className="absolute top-1/2 right-10 z-20 hidden w-[400px] -translate-y-1/2 xl:block">
      <svg
        viewBox="0 0 400 320"
        className="h-auto w-full touch-none select-none"
        aria-hidden="true"
        focusable="false"
        onPointerMove={onPointerMove}
        onPointerLeave={() => choose(-1)}
      >
        {RINGS.map((r, i) => {
          const { x: dx, z } = pos[i];
          const at = (ring: Pt[], zz: number) => ring.map((p) => P(p[0] + dx, p[1], zz));
          const traySil = pathOf(hull([...at(r.tray, z), ...at(r.tray, z + WALL)]), true);
          const trayCrease = pathOf(at(r.trayIn, z + WALL), true);
          const envSil = pathOf(hull([...at(r.env, z + 2.5), ...at(r.env, z + 4.5)]), true);
          const envCrease = pathOf(at(r.envIn, z + 4.5), true);
          const fx0 = r.x0 + IN,
            fx1 = r.x1 - IN,
            cxm = (fx0 + fx1) / 2,
            zt = z + 4.6;
          const flap =
            pathOf([P(fx0 + dx, Y0 + IN, zt), P(cxm + dx, (Y0 + Y1) / 2, zt)], false) +
            pathOf([P(fx1 + dx, Y0 + IN, zt), P(cxm + dx, (Y0 + Y1) / 2, zt)], false);
          const isActive = i === active;
          const bright = isActive || (active < 0 && i === REST_I);
          return (
            <g key={NAMES[i][0]}>
              <path d={traySil} fill={BLUE} stroke={isActive ? "#ffffff" : "rgba(255,255,255,0.72)"} strokeWidth={1.4} />
              <path d={trayCrease} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
              <path d={envSil} fill={BLUE} stroke={bright ? "#ffffff" : "rgba(255,255,255,0.72)"} strokeWidth={1.4} />
              <path d={envCrease} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
              <path d={flap} fill="none" stroke={isActive ? "#ffffff" : "rgba(255,255,255,0.5)"} strokeWidth={1.2} />
            </g>
          );
        })}
      </svg>
      <p aria-live="polite" className="mt-1 text-right font-mono text-[10px] tracking-[0.18em] text-white/70 uppercase">
        {active < 0 ? "rest" : `${NAMES[active][0]} · ${NAMES[active][1]}`}
      </p>
    </div>
  );
}
