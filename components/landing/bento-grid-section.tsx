"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PeakChart } from "@/components/ui/peak-chart";
import { ArrowUpRight, Copy } from "lucide-react";

/*
 * Bento showcase below the placement section — reru feature tiles: deep-dark
 * surfaces (#04070c / black), #0052ff accent, square corners, no borders.
 */

function Tile({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  return (
    <article
      className={`relative isolate flex min-h-[210px] min-w-0 flex-col overflow-hidden rounded-xl border border-[#f4eeee14] bg-[#10070b] text-[#f4eeee] lg:min-h-0 ${className}`}
      style={style}
    >
      {children}
    </article>
  );
}

const TITLE = "text-[19px] font-medium tracking-tight text-[#f4eeee]";

/* ---------------------------------- tiles ---------------------------------- */

function PeakDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 280, h: 262 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (w > 0 && h > 0) setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative flex flex-1 items-center justify-center overflow-hidden">
      <PeakChart
        width={size.w}
        height={size.h}
        spread
        data={[45, 51, 49, 57, 62, 66, 64, 73, 79, 84, 89, 93, 96]}
        value={96}
        valueSuffix="%"
        title="Review Real Time Deliverability Placement"
        caption=""
        updatedText=""
        trend="none"
        defaultPeriod="Monthly"
        periods={["Monthly"]}
        loop={9}
      />
    </div>
  );
}

function ResultsTile({ className }: { className: string }) {
  return (
    <Tile className={className} style={{ background: "#000000", borderRadius: 0, borderColor: "transparent" }}>
      <PeakDemo />
    </Tile>
  );
}

function FastTile({ className }: { className: string }) {
  const rings = [
    { r: 42, stroke: "#ffffff", opacity: 0.9, delay: "0s" },
    { r: 72, stroke: "#ffffff", opacity: 0.55, delay: "0.6s" },
    { r: 102, stroke: "#ffffff", opacity: 0.4, delay: "1.2s" },
    { r: 132, stroke: "#ffffff", opacity: 0.25, delay: "1.8s" },
    { r: 162, stroke: "#ffffff", opacity: 0.45, delay: "2.4s" },
  ];
  return (
    <Tile className={className} style={{ background: "#0052ff", borderRadius: 0, borderColor: "transparent" }}>
      <svg viewBox="0 0 360 360" className="absolute top-[-85%] left-1/2 h-[190%] -translate-x-1/2" aria-hidden>
        {rings.map((ring) => (
          <circle
            key={ring.r}
            cx="180"
            cy="180"
            r={ring.r}
            fill="none"
            stroke={ring.stroke}
            strokeOpacity={ring.opacity}
            strokeWidth="1.5"
            strokeDasharray="0.1 3.6"
            strokeLinecap="round"
            className="bento-ring"
            style={{ animationDelay: ring.delay }}
          />
        ))}
      </svg>
      {/* api.tsx code panel, half cut at the bottom-right corner */}
      <div aria-hidden className="absolute right-[-8%] bottom-[-60%] w-[240px] lg:right-[-8%] lg:bottom-[-14%] lg:w-[330px] bg-[#000000] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="flex items-center gap-1.5 text-[11px] text-white/80">
            <img
              src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/typescript/default.svg"
              alt=""
              width={14}
              height={14}
              className="size-3.5 shrink-0"
            />
            api.tsx
          </span>
          <Copy className="size-3 text-white/40" />
        </div>
        <div className="px-3 py-2.5 font-mono text-[12.35px] leading-[19.5px] whitespace-pre lg:text-[13.65px] lg:leading-[22.1px]">
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">1</span>
            <span className="text-[#0052ff]">const</span> <span className="text-white/85">res</span> <span className="text-white/50">=</span>{" "}
            <span className="text-[#0052ff]">await</span> <span className="text-white/85">fetch</span>
            <span className="text-white/50">(</span>
          </div>
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">2</span>
            {"  "}
            <span className="text-[#0052ff]">&quot;https://api.reru.io/v1/validate&quot;</span>
            <span className="text-white/50">,</span>
          </div>
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">3</span>
            {"  "}
            <span className="text-white/50">{"{"}</span>
          </div>
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">4</span>
            {"    "}
            <span className="text-white/85">method</span>
            <span className="text-white/50">: </span>
            <span className="text-[#0052ff]">&quot;POST&quot;</span>
            <span className="text-white/50">,</span>
          </div>
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">5</span>
            {"    "}
            <span className="text-white/85">headers</span>
            <span className="text-white/50">: {"{"} </span>
            <span className="text-[#0052ff]">&quot;Content-Type&quot;</span>
            <span className="text-white/50">: </span>
            <span className="text-[#0052ff]">&quot;application/json&quot;</span>
            <span className="text-white/50"> {"}"},</span>
          </div>
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">6</span>
            {"    "}
            <span className="text-white/85">body</span>
            <span className="text-white/50">: JSON.</span>
            <span className="text-white/85">stringify</span>
            <span className="text-white/50">({"{"} email {"}"}),</span>
          </div>
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">7</span>
            {"  "}
            <span className="text-white/50">{"}"}</span>
            <span className="text-white/50">,</span>
          </div>
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">8</span>
            <span className="text-white/50">);</span>
          </div>
          <div>
            <span className="mr-3 inline-block w-4 text-right text-white/25 select-none">9</span>
            <span className="text-[#0052ff]">const</span> <span className="text-white/85">data</span> <span className="text-white/50">=</span>{" "}
            <span className="text-[#0052ff]">await</span> <span className="text-white/85">res</span>
            <span className="text-white/50">.</span>
            <span className="text-white/85">json</span>
            <span className="text-white/50">();</span>
          </div>
        </div>
      </div>
      <div className="relative flex flex-1 items-start px-6 pt-10">
        <h3 className={`${TITLE} text-left text-[26px] leading-snug lg:text-[32px]`}>
          Automate Validations
          <br />
          with API
          <ArrowUpRight className="ml-1 inline-block size-[26px] align-baseline lg:size-[32px]" strokeWidth={2.5} />
        </h3>
      </div>
    </Tile>
  );
}

/* --------------------------------- section --------------------------------- */

export function BentoGridSection() {
  return (
    <section id="product" aria-label="Platform highlights" className="relative w-full scroll-mt-20 bg-[#05070D]">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20 md:px-10 md:pb-28">
        <div
          className="bento-grid-areas grid grid-cols-1 gap-3 bg-[#05070D] p-2 sm:grid-cols-2 lg:auto-rows-[196px] lg:grid-cols-12"
        >
          <ResultsTile className="sm:col-span-2 lg:col-span-5 lg:row-span-2" />
          <FastTile className="sm:col-span-2 lg:col-span-7 lg:row-span-2" />
        </div>
      </div>
    </section>
  );
}
