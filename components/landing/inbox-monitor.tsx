"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Inbox, Menu, Search, Send, ShieldAlert, Star } from "lucide-react";

/** Design size of the 3D stage. It is scaled to fit its container. */
const STAGE_W = 860;
const STAGE_H = 600;

/** Dot-run widths for sender and subject, varied so rows don't look identical. */
const MAIL = [[72, 250], [96, 190], [60, 290], [84, 220], [100, 160], [68, 270], [90, 200], [56, 240]] as const;

const ROWS = 6;

/** Square-dotted outline that fills its parent. */
function Dots({ opacity = 0.75, fill = "none" }: { opacity?: number; fill?: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      <rect width="100%" height="100%" fill={fill} stroke="white" strokeOpacity={opacity} strokeWidth="1.75" strokeDasharray="1.75 4" />
    </svg>
  );
}

/** A run of square dots standing in for text. */
function DotText({ width, opacity = 0.85 }: { width: number; opacity?: number }) {
  return (
    <span
      className="block h-[3px] shrink-0"
      style={{ width, opacity, backgroundImage: "repeating-linear-gradient(to right, white 0 3px, transparent 3px 8px)" }}
    />
  );
}

/** A real CSS 3D box, centred on (x, y, z), with all six faces outlined. */
function Box({ w, h, d, x = 0, y = 0, z = 0, front, fill }: {
  w: number; h: number; d: number; x?: number; y?: number; z?: number;
  front?: ReactNode; fill?: string;
}) {
  const face = (fw: number, fh: number, transform: string, opacity: number, children?: ReactNode, bg?: string) => (
    <div
      className="absolute"
      style={{ width: fw, height: fh, left: -fw / 2, top: -fh / 2, transform }}
    >
      <Dots opacity={opacity} fill={bg} />
      {children}
    </div>
  );

  return (
    <div className="absolute [transform-style:preserve-3d]" style={{ left: STAGE_W / 2 + x, top: STAGE_H / 2 + y, transform: `translateZ(${z}px)` }}>
      {face(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, 0.25)}
      {face(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, 0.3)}
      {face(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, 0.55)}
      {face(w, d, `rotateX(90deg) translateZ(${h / 2}px)`, 0.55)}
      {face(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`, 0.3)}
      {face(w, h, `translateZ(${d / 2}px)`, 0.9, front, fill)}
    </div>
  );
}

const dotted: CSSProperties = {
  backgroundImage: "repeating-linear-gradient(to right, rgba(255,255,255,0.45) 0 1.5px, transparent 1.5px 6px)",
  backgroundSize: "100% 1px",
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
};

function InboxScreen() {
  const [count, setCount] = useState(ROWS);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setCount((c) => c + 1), 1800);
    return () => window.clearInterval(timer);
  }, []);

  // Newest first. The key is the arrival number, so only the new row animates in.
  const rows = Array.from({ length: ROWS }, (_, i) => count - 1 - i);

  return (
    <div className="absolute inset-3 flex flex-col text-white">
      <Dots opacity={0.45} />
      <div className="flex h-12 items-center gap-4 px-4" style={dotted}>
        <Menu className="size-4" strokeWidth={1.25} />
        <DotText width={48} />
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="w-32 shrink-0 space-y-1 p-3 text-xs">
          <span className="relative mb-3 flex h-8 items-center justify-center font-medium">
            <Dots opacity={0.9} />
            <DotText width={48} />
          </span>
          {([[Inbox, "Inbox"], [Star, "Starred"], [Send, "Sent"], [ShieldAlert, "Spam"]] as const).map(([Icon, label], i) => (
            <span key={label} className={`relative flex h-7 items-center gap-2 px-2 ${i ? "text-white/65" : "font-medium"}`}>
              {i === 0 && <Dots opacity={0.6} />}
              <Icon className="size-3.5" strokeWidth={1.25} />
              <DotText width={label.length * 8} opacity={i ? 0.6 : 0.9} />
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="grid h-9 grid-cols-3 text-xs" style={dotted}>
            {["Primary", "Promotions", "Social"].map((tab, i) => (
              <span key={tab} className={`relative flex items-center px-3 ${i ? "text-white/60" : "font-medium"}`}>
                <DotText width={tab.length * 8} opacity={i ? 0.6 : 0.9} />
                {i === 0 && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white" />}
              </span>
            ))}
          </div>
          <ul className="overflow-hidden">
            {rows.map((n) => {
              const [from, subject] = MAIL[n % MAIL.length];
              return (
                <li
                  key={n}
                  className={`flex h-[46px] items-center gap-3 px-3 text-xs whitespace-nowrap ${n >= ROWS ? "animate-[mail-in_500ms_ease-out]" : ""}`}
                  style={dotted}
                >
                  <span className="relative size-3 shrink-0"><Dots /></span>
                  <Star className="size-3.5 shrink-0 text-white/60" strokeWidth={1.25} />
                  <span className="w-28 shrink-0"><DotText width={from} /></span>
                  <span className="min-w-0 flex-1 overflow-hidden"><DotText width={subject} opacity={0.55} /></span>
                  <DotText width={16} opacity={0.55} />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function InboxMonitor({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / STAGE_W, height / STAGE_H));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <style>{`@keyframes mail-in { from { opacity: 0; transform: translateY(-100%); } }`}</style>
      <div
        className="absolute bottom-0 left-1/2 origin-bottom"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})`, perspective: 1800 }}
      >
        <div className="relative h-full w-full [transform-style:preserve-3d]" style={{ transform: "rotateX(-5deg) rotateY(-33deg)" }}>
          {/* Display */}
          <Box w={680} h={410} d={22} y={10} fill="#0052ff" front={<InboxScreen />} />
          {/* Stand neck. It runs past the bottom edge, so the foot is never seen. */}
          <Box w={120} h={300} d={18} y={360} z={-45} />
        </div>
      </div>
    </div>
  );
}