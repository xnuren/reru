"use client";

import { useState } from "react";

/**
 * Checker flow — three isometric dotted-outline steps (Email → Score →
 * Verdict), blue theme. Pure SVG + React, no dependencies. Hover or focus a
 * step to highlight it; the tooltip follows. Edit STEPS below for copy.
 */

const STEPS = [
  { name: "Email", label: "1", title: "Email", desc: "Paste or forward the message you want checked. We read the headers, body and links." },
  { name: "Score", label: "2", title: "Score", desc: "Authentication, content and links are each analysed and combined into a single score." },
  { name: "Verdict", label: "3", title: "Verdict", desc: "A clear result: safe to read, or something to be careful with, with the reasons why." },
];

// Theme
const BLUE = "#0052FF";
const BLUE_EDGE = "#4D8DFF";

// Geometry (2:1 isometric)
const W = 1000;
const H = 420;
const A = 86; // half width of top rhombus
const B = 34; // half height of top rhombus
const SLOPE = B / A;
const BASE_Y = 300;
const STEP_X = 230;
const START_X = 300;
const STEP_Y = 70;
const FIRST_TOP_Y = 260;
const LIFT = 30;

export function StrategyRiskReturn() {
  const [active, setActive] = useState(1);

  const bars = STEPS.map((s, i) => ({
    ...s,
    i,
    cx: START_X + STEP_X * i,
    topY: FIRST_TOP_Y - STEP_Y * i,
  }));
  const cur = bars[active];
  const tipTop = cur.topY - LIFT - B - 16;

  return (
    <section
      style={{
        background: "transparent",
        color: "#fff",
        borderRadius: 20,
        padding: "24px 32px 8px",
        overflow: "visible",
        fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ position: "relative" }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ display: "block" }}
          role="img"
          aria-label="Three steps: Email, Score, Verdict"
        >
          <defs>
            <linearGradient id="sr-fade-grad" gradientUnits="userSpaceOnUse" x1="0" y1={BASE_Y - 90} x2="0" y2={BASE_Y + 5}>
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </linearGradient>
            <mask id="sr-fade" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <rect x="0" y="0" width={W} height={H} fill="url(#sr-fade-grad)" />
              <rect x="0" y="0" width={W} height={BASE_Y - 90} fill="#fff" />
            </mask>
            <linearGradient id="sr-active-side" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={BLUE} stopOpacity="0.28" />
              <stop offset="1" stopColor={BLUE} stopOpacity="0.06" />
            </linearGradient>
            <pattern id="sr-hatch" width="3" height="3" patternUnits="userSpaceOnUse">
              <rect width="3" height="3" fill="rgba(0,82,255,0.30)" />
              <rect width="1" height="3" fill="rgba(122,165,255,0.35)" />
            </pattern>
          </defs>

          <g mask="url(#sr-fade)">
            {bars.map(({ name, label, cx, topY, i }) => {
              const on = i === active;
              const bottom = BASE_Y + LIFT;
              const stroke = on ? BLUE_EDGE : "rgba(122,165,255,0.30)";
              const sideFill = on ? "url(#sr-active-side)" : "#A9C6FF";
              const topFill = on ? "url(#sr-hatch)" : "#C9DCFF";
              const rhombus = `${cx},${topY - B} ${cx + A},${topY} ${cx},${topY + B} ${cx - A},${topY}`;
              const left = `${cx - A},${topY} ${cx},${topY + B} ${cx},${bottom + B} ${cx - A},${bottom}`;
              const right = `${cx},${topY + B} ${cx + A},${topY} ${cx + A},${bottom} ${cx},${bottom + B}`;
              const common = {
                stroke,
                strokeWidth: 1.25,
                strokeDasharray: "3 4",
                strokeLinejoin: "round" as const,
              };
              return (
                <g
                  key={name}
                  tabIndex={0}
                  role="button"
                  aria-label={`${label}. ${name}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  style={{
                    cursor: "pointer",
                    outline: "none",
                    transform: `translateY(${on ? -LIFT : 0}px)`,
                    transition: "transform 0.35s cubic-bezier(.2,.8,.2,1)",
                  }}
                >
                  <polygon points={left} fill={sideFill} {...common} style={{ transition: "stroke 0.3s" }} />
                  <polygon points={right} fill={sideFill} {...common} style={{ transition: "stroke 0.3s" }} />
                  <polygon points={rhombus} fill={topFill} {...common} style={{ transition: "stroke 0.3s" }} />

                  {/* step number on the top face */}
                  <text
                    transform={`matrix(1 ${-SLOPE} 1 ${SLOPE} ${cx} ${topY})`}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="42"
                    fontStyle="italic"
                    fontWeight="500"
                    fill={on ? "#BFD5FF" : "rgba(0,52,180,0.55)"}
                    style={{ transition: "fill 0.3s", userSelect: "none" }}
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        <div
          role="status"
          style={{
            position: "absolute",
            left: `${(cur.cx / W) * 100}%`,
            top: `${(tipTop / H) * 100}%`,
            transform: "translate(-50%, -100%)",
            width: 275,
            maxWidth: "46%",
            padding: "12px 14px 13px",
            borderRadius: 10,
            background: "#12161f",
            border: "1px solid rgba(122,165,255,0.22)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.45)",
            fontSize: 14,
            lineHeight: 1.55,
            pointerEvents: "none",
            transition: "left 0.35s cubic-bezier(.2,.8,.2,1), top 0.35s cubic-bezier(.2,.8,.2,1)",
          }}
        >
          <div style={{ fontWeight: 500, marginBottom: 4 }}>
            {cur.label} · {cur.title}
          </div>
          <div style={{ color: "rgba(255,255,255,0.58)" }}>{cur.desc}</div>
        </div>
      </div>
    </section>
  );
}