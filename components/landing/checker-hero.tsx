"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import RodBackground from "@/components/landing/rod-background";

const LINE = "Know where your email lands.";

/**
 * Checker hero — the home hero design (`hero.tsx`) cloned for this page:
 * fixed rod scene portal + veil, bottom-left hairline heading block,
 * bookend segmented buttons revealed after the loader (500ms auto or
 * first scroll gesture, dust burst), header gated until ready, and the
 * reduced-motion settled state. Only the line's links differ: the
 * primary button runs the test below (`#spam-check`), Contact Sales
 * mails us.
 */
export function CheckerHero() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const sceneVeilRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [scenePaused, setScenePaused] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mirrors home hero sequencing (rule.md §20)
    setSceneReady(true);
  }, []);

  useEffect(() => {
    const section = document.getElementById("checker");
    if (!section) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setScenePaused(!entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sceneReady) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = sceneRef.current;
    const veil = sceneVeilRef.current;
    const heading = headingRef.current;
    const actions = actionsRef.current;
    const dust = dustRef.current;
    if (!scene || !veil || !heading || !actions || !dust) return;

    const buttons = actions.querySelectorAll<HTMLElement>("[data-slot='button']");
    let introPlayed = false;
    let buttonsShown = false;
    let touchY = 0;
    let removeListeners = () => {};

    const showSettled = () => {
      document.documentElement.dataset.heroReady = "true";
      const header = document.querySelector<HTMLElement>("[data-site-header]");
      if (header) {
        header.style.opacity = "1";
        header.style.visibility = "visible";
      }
      gsap.set(scene, { autoAlpha: 1 });
      gsap.set(veil, { autoAlpha: 0 });
      gsap.set(heading, { autoAlpha: 1 });
      gsap.set(buttons, { autoAlpha: 1, rotateX: 0, y: 0, filter: "none" });
      actions.style.pointerEvents = "auto";
      document.body.style.overflow = "";
    };

    if (reduce) {
      showSettled();
      return;
    }

    gsap.set(heading, { autoAlpha: 1 });
    gsap.set(buttons, { autoAlpha: 0 });

    const openScene = () => {
      if (introPlayed) return;
      introPlayed = true;
      const header = document.querySelector<HTMLElement>("[data-site-header]");
      const headerAlreadyShown = document.documentElement.hasAttribute("data-loader-settled");
      if (header && !headerAlreadyShown) {
        header.style.opacity = "0";
        header.style.visibility = "visible";
      }
      document.documentElement.dataset.heroReady = "true";
      gsap.set(scene, { autoAlpha: 1 });
      gsap.to(veil, { autoAlpha: 0, duration: 1.05, ease: "power2.out" });
      if (header && !headerAlreadyShown) {
        gsap.to(header, { autoAlpha: 1, duration: 0.8, ease: "power2.out" });
      }
    };

    const revealButtons = () => {
      const particles = spawnDust(dust);
      const buttonTimeline = gsap.timeline({
        onComplete: () => particles.forEach((node) => node.remove()),
      });
      if (particles.length) {
        buttonTimeline.fromTo(
          particles,
          {
            x: () => gsap.utils.random(-30, actions.offsetWidth + 30),
            y: () => gsap.utils.random(-180, -30),
            z: () => gsap.utils.random(-260, 180),
            autoAlpha: () => gsap.utils.random(0.35, 1),
            scale: () => gsap.utils.random(0.5, 1.8),
          },
          {
            x: () => gsap.utils.random(0, Math.max(actions.offsetWidth, 24)),
            y: () => gsap.utils.random(0, Math.max(actions.offsetHeight, 16)),
            z: 0,
            autoAlpha: 0,
            duration: 1.05,
            ease: "power3.out",
            stagger: { each: 0.004, from: "random" },
            immediateRender: false,
          },
        );
      }
      buttonTimeline.fromTo(
        buttons,
        { autoAlpha: 0, rotateX: 32, y: 18, filter: "blur(8px)" },
        {
          autoAlpha: 1,
          rotateX: 0,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.08,
          ease: "power2.out",
        },
        0.2,
      );
    };

    const releaseScroll = () => {
      document.body.style.overflow = "";
      removeListeners();
    };

    const settleFromScroll = () => {
      openScene();
      if (!buttonsShown) {
        buttonsShown = true;
        actions.style.pointerEvents = "auto";
        revealButtons();
      }
      releaseScroll();
    };

    const onWheel = (event: WheelEvent) => {
      const dominant = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (dominant > 0) settleFromScroll();
    };

    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0]?.clientY ?? touchY;
    };

    const onTouchMove = (event: TouchEvent) => {
      const nextY = event.touches[0]?.clientY ?? touchY;
      const delta = touchY - nextY;
      touchY = nextY;
      if (delta > 6) settleFromScroll();
    };

    const arm = () => {
      document.body.style.overflow = "";
      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      // Reveal without requiring a scroll gesture — CTAs must never stay
      // hidden/inert for visitors (or keyboard users) who simply don't scroll.
      const autoReveal = window.setTimeout(settleFromScroll, 500);
      removeListeners = () => {
        window.clearTimeout(autoReveal);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
      };
    };

    const wait = window.setInterval(() => {
      if (document.querySelector('[aria-label="Loading reru.io"]')) return;
      window.clearInterval(wait);
      arm();
    }, 50);

    return () => {
      window.clearInterval(wait);
      removeListeners();
      document.body.style.overflow = "";
    };
  }, [sceneReady]);

  return (
    <section
      id="checker"
      className="relative -mt-[2.2rem] flex min-h-dvh w-full flex-col border-b border-black/10 bg-transparent dark:border-white/10"
    >
      <style>{`
        html:not([data-hero-ready]):not([data-loader-settled]) [data-site-header] {
          opacity: 0;
          visibility: hidden;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-hero-scene] { opacity: 1 !important; }
          [data-hero-scene-veil] { display: none !important; }
          [data-hero-heading] { opacity: 1 !important; transform: none !important; }
          html:not([data-hero-ready]) [data-site-header] {
            opacity: 1 !important;
            visibility: visible !important;
          }
        }
      `}</style>

      {sceneReady
        ? createPortal(
            <div ref={sceneRef} data-hero-scene className="pointer-events-none fixed inset-0 z-0">
              <RodBackground bg="bg-white dark:bg-[#05070D]" className="z-0" paused={scenePaused} />
              <div ref={sceneVeilRef} data-hero-scene-veil className="absolute inset-0 bg-white dark:bg-[#05070D]" />
            </div>,
            document.body,
          )
        : null}

      <div className="relative z-10 flex min-h-dvh w-full flex-col">
        <div className="mt-auto w-full md:max-w-[50vw]">
          <div className="border-b border-black/15 dark:border-white/15">
            <div className="overflow-hidden px-6 pt-5 pb-4 sm:px-8 sm:pb-5">
              <h1
                ref={headingRef}
                data-hero-heading
                className="font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-black dark:text-white sm:text-4xl sm:leading-[1.08]"
              >
                {LINE}
              </h1>
            </div>
          </div>
          <div
            ref={actionsRef}
            className="pointer-events-none relative px-6 py-4 sm:px-8"
            style={{ perspective: "800px" }}
          >
            <div
              ref={dustRef}
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ transformStyle: "preserve-3d" }}
            />
            <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-overused-grotesk)]">
              <Button
                size="sm"
                nativeButton={false}
                render={<a href="#spam-check" />}
                className="group relative h-9 min-w-0 shrink-0 justify-center gap-2 bg-black px-3 font-[family-name:var(--font-overused-grotesk)] text-sm font-normal tracking-tight text-white opacity-0 shadow-none hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 sm:h-10 sm:px-4 sm:text-base"
              >
                {/* blue bookend at the trailing edge, matching the button after it */}
                <span aria-hidden className="absolute inset-y-0 -right-3 w-1.5 bg-[#0052ff]" />
                Run a free test
                <ArrowUpRightNudge className="text-white dark:text-[#0052FF]" />
              </Button>
              <Button
                size="sm"
                nativeButton={false}
                render={<a href="mailto:hello@reru.io" />}
                className="group relative h-9 min-w-0 shrink-0 justify-center gap-2 bg-[#0052ff] px-4 font-[family-name:var(--font-overused-grotesk)] text-sm font-normal tracking-tight text-white opacity-0 shadow-none hover:bg-[#0047db] sm:h-10 sm:px-5 sm:text-base"
              >
                Contact Sales
                {/* blue bookend, detached so it reads as its own accent */}
                <span aria-hidden className="absolute inset-y-0 -right-3 w-1.5 bg-[#0052ff]" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowUpRightNudge({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex size-4 overflow-hidden ${className}`}>
      <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover/button:translate-x-full group-hover/button:-translate-y-full" />
      <ArrowUpRight className="absolute size-4 -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover/button:translate-x-0 group-hover/button:translate-y-0" />
    </span>
  );
}

function spawnDust(layer: HTMLDivElement) {
  const count = 120;
  const nodes: HTMLSpanElement[] = [];
  for (let index = 0; index < count; index += 1) {
    const dot = document.createElement("span");
    const size = index % 4 === 0 ? 3 : 2;
    dot.setAttribute("aria-hidden", "true");
    dot.style.position = "absolute";
    dot.style.left = "0";
    dot.style.top = "0";
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.borderRadius = "999px";
    dot.style.background =
      index % 3 === 0
        ? document.documentElement.classList.contains("dark")
          ? "#FFFFFF"
          : "#0A0A0A"
        : "#0052ff";
    dot.style.pointerEvents = "none";
    layer.appendChild(dot);
    nodes.push(dot);
  }
  return nodes;
}
