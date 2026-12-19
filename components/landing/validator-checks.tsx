"use client";

import { useEffect, useRef, useState } from "react";
import { Archivo_Narrow } from "next/font/google";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const CHECKS = [
  {
    n: "01",
    title: "Upload your list",
    body: "Send us every address you plan to mail — your full list, ready for checking in minutes.",
  },
  {
    n: "02",
    title: "We check every address",
    body: "Each email is processed against syntax, DNS and MX records. Disposable and invalid addresses are flagged and removed.",
  },
  {
    n: "03",
    title: "Test delivery to the mail server",
    body: "Personal addresses are validated with a live MX test delivery, so only inboxes that actually accept mail survive.",
  },
  {
    n: "04",
    title: "Download your clean list",
    body: "Your list is complete and ready to download — validated emails only, with bounced and invalid addresses already removed.",
  },
] as const;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Sequential check rows, scroll-driven in both layouts:
 * - lg: pinned 230vh track — scroll travel drives each row up from below
 *   in turn; a row must finish arriving (and fill black) before the next
 *   starts, earlier rows stay grey, and the pin releases after the last.
 * - below lg: no pin (unstable on mobile browsers) — each row rises and
 *   fills as it travels up through the viewport instead.
 * Reduced motion renders the final state in normal flow.
 */
export function ValidatorChecks() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<Array<HTMLElement | null>>([]);
  const [travel, setTravel] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const [mobileProgress, setMobileProgress] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const updateMode = () => setDesktop(mq.matches);
    updateMode();
    mq.addEventListener("change", updateMode);
    return () => mq.removeEventListener("change", updateMode);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduce) {
        setTravel(1);
        setMobileProgress([1, 1, 1, 1]);
        return;
      }
      if (window.innerWidth < 1024) {
        const vh = window.innerHeight;
        const next = rowRefs.current.map((el) => {
          if (!el) return 1;
          const rect = el.getBoundingClientRect();
          return clamp01((vh * 0.9 - rect.top) / (vh * 0.45));
        });
        setMobileProgress((prev) =>
          next.every((v, i) => Math.abs(v - prev[i]) < 0.005) ? prev : next,
        );
        return;
      }
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const pinDistance = rect.height - window.innerHeight;
      setTravel(pinDistance > 0 ? clamp01(-rect.top / pinDistance) : 1);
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

  // Each row owns a sequential slice of the pin travel; the last slice
  // completes at 80% so the finished stack holds before the pin releases.
  const rowProgress = (i: number) =>
    desktop ? clamp01((travel - i * 0.2) / 0.2) : (mobileProgress[i] ?? 0);
  const activeIndex = CHECKS.reduce(
    (found, _check, i) => (rowProgress(i) > 0 ? i : found),
    -1,
  );

  return (
    <section
      ref={sectionRef}
      aria-label="What every check runs"
      className="relative motion-reduce:h-auto lg:h-[230vh]"
    >
      <div className="relative overflow-hidden motion-reduce:static motion-reduce:h-auto lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
        <div className="relative w-full py-16 sm:py-20 md:py-24 lg:py-0">
          {CHECKS.map((check, i) => {
            const progress = rowProgress(i);
            const isActive = i === activeIndex;
            const fill = `${progress * 100}%`;
            return (
              <article
                key={check.n}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                style={{
                  transform: `translateY(${(1 - progress) * 80}px)`,
                  opacity: progress,
                }}
                className="relative grid gap-3 py-10 sm:py-12 md:grid-cols-[3rem_1fr_1fr] md:items-baseline md:gap-6"
              >
                {i > 0 ? (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
                    }}
                  />
                ) : null}
                <span
                  aria-hidden
                  className={`font-mono text-[11px] leading-none ${
                    isActive ? "text-[#0052FF]" : "text-black/40 dark:text-white/40"
                  }`}
                >
                  •{check.n}
                </span>
                <h3
                  style={
                    isActive
                      ? {
                          backgroundImage: `linear-gradient(90deg, var(--heading-fill) ${fill}, var(--heading-rest) ${fill})`,
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                        }
                      : { color: "var(--inactive-title)" }
                  }
                  className="font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight sm:text-4xl"
                >
                  {check.title}
                </h3>
                <p
                  style={{
                    opacity: progress,
                    transform: `translateY(${(1 - progress) * 8}px)`,
                  }}
                  className={`${archivoNarrow.className} max-w-sm text-[15px] leading-relaxed tracking-[0.02em] text-black/65 uppercase dark:text-white/65`}
                >
                  {check.body}
                </p>
              </article>
            );
          })}
        </div>

        {/* Gradient masks fade rows in/out at the pinned viewport edges */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden h-28 bg-gradient-to-b from-white to-transparent dark:from-[#05070D] lg:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-28 bg-gradient-to-t from-white to-transparent dark:from-[#05070D] lg:block"
        />
      </div>

      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 -mx-5 h-px sm:-mx-8 md:-mx-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
        }}
      />
    </section>
  );
}
