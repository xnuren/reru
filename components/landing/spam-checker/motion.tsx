"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Counts up to `to` when scrolled into view. */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/** Pointer-driven 3D tilt with a moving highlight. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateZ(0)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`relative transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d] ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(0,82,255,0.14), transparent 60%)" }}
      />
    </div>
  );
}

/** Thin top-of-page scroll progress bar. */
export function ScrollProgress() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const d = document.documentElement;
        const p = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight);
        if (ref.current) ref.current.style.transform = `scaleX(${p})`;
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    on();
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <span
      ref={ref}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-[#0052FF]"
    />
  );
}

/**
 * Sticky list: left column pins the heading + active illustration while the
 * numbered items on the right scroll past (Sharplink "Stack for Stacking" layout).
 */
export function StickyList({
  heading,
  items,
}: {
  heading: ReactNode;
  items: { n: string; title: string; body: string }[];
}) {
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:h-fit">
        {heading}
        <div className="mt-10 hidden items-end gap-3 lg:flex" aria-hidden>
          <span className="font-[family-name:var(--font-manrope)] text-8xl leading-none font-medium tracking-tight text-black dark:text-white">
            {items[active]?.n}
          </span>
          <span className="pb-3 font-mono text-xs text-black/40 dark:text-white/40">/ {String(items.length).padStart(2, "0")}</span>
        </div>
      </div>
      <ol className="space-y-1">
        {items.map((it, i) => (
          <li
            key={it.n}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`border-l-2 bg-[#F4F4F5] p-6 transition-all duration-500 sm:p-8 dark:bg-[#0D0F14] ${
              active === i ? "border-[#0052FF] opacity-100" : "border-transparent opacity-45"
            }`}
          >
            <span className="font-mono text-[11px] text-[#0052FF]">{it.n}</span>
            <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-2xl font-medium tracking-tight text-black dark:text-white">
              {it.title}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed tracking-[0.02em] text-black/55 uppercase dark:text-white/55">
              {it.body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
