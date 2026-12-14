"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

/**
 * Extra scroll between sections, as a fraction of the screen.
 * Short runways finish the handoff quickly. Long ones keep the
 * outgoing page in place while the next one eases in.
 * Even handoffs rise. Odd handoffs enter from the side.
 */
const PACES = [0.32, 0.7, 1.15, 1.05, 0.4, 0.65, 1, 1.2];

const easeOut = (p: number) => 1 - (1 - p) * (1 - p);
const easeIn = (p: number) => p * p;

export function ScrollStage({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let revert = () => {};
    let cancelled = false;
    const previousOverflow = document.documentElement.style.overflowX;
    document.documentElement.style.overflowX = "clip";

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-scroll-panel]", root);

        panels.forEach((panel, index) => {
          const next = panels[index + 1];
          const space = panel.nextElementSibling;
          if (!next || !(space instanceof HTMLElement) || !space.hasAttribute("data-scroll-space")) {
            return;
          }

          const sheet = next.querySelector<HTMLElement>("[data-scroll-sheet]");
          if (!sheet) return;

          const horizontal = index % 2 === 1;
          const fromLeft = index % 4 === 3;
          const fast = Number(space.dataset.pace) < 0.8;
          const last = index === panels.length - 2;
          let origin = 0;

          const layoutTop = () => {
            const y = Number(gsap.getProperty(sheet, "y")) || 0;
            return sheet.getBoundingClientRect().top - y;
          };

          const place = (progress: number) => {
            const current = layoutTop();
            const linear = origin * (1 - progress);
            const shaped = fast ? easeOut(progress) : easeIn(progress);
            const blended = progress + (shaped - progress) * 0.5;
            const desired = horizontal ? 0 : origin * (1 - blended);
            const side = fromLeft ? -100 : 100;
            // The last page ends in normal flow at the bottom of the document.
            const y = last ? -current * (1 - blended) : desired - (horizontal ? current : linear);

            gsap.set(panel, { zIndex: 1 });
            gsap.set(next, { zIndex: 20 });
            gsap.set(sheet, {
              y,
              xPercent: horizontal ? side * (1 - blended) : 0,
            });
          };

          const release = () => {
            gsap.set(sheet, { y: 0, xPercent: 0 });
            gsap.set(next, { clearProps: "zIndex" });
            gsap.set(panel, { clearProps: "zIndex" });
          };

          ScrollTrigger.create({
            trigger: panel,
            start: () => Math.max(0, window.scrollY + panel.getBoundingClientRect().bottom - window.innerHeight),
            endTrigger: last ? undefined : next,
            end: last ? () => ScrollTrigger.maxScroll(window) - 1 : "top top",
            pin: panel,
            pinSpacing: false,
            invalidateOnRefresh: true,
            onEnter: (self) => {
              origin = self.progress < 0.999 ? layoutTop() / (1 - self.progress) : layoutTop();
              place(self.progress);
            },
            onEnterBack: (self) => {
              origin = self.progress < 0.999 ? layoutTop() / (1 - self.progress) : layoutTop();
              place(self.progress);
            },
            onUpdate: (self) => {
              if (!self.isActive) return;
              place(self.progress);
            },
            onLeave: release,
            onLeaveBack: release,
          });
        });
      }, root);

      revert = () => ctx.revert();
      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      document.documentElement.style.overflowX = previousOverflow;
      revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          [data-scroll-space] { display: none !important; }
        }
      `}</style>
      {items.map((child, index) => (
        <div key={index}>
          <div data-scroll-panel className="relative bg-background">
            <div data-scroll-sheet className="relative bg-background">
              {child}
            </div>
          </div>
          {index < items.length - 1 ? (
            <div
              data-scroll-space
              data-pace={PACES[index % PACES.length]}
              aria-hidden
              className="pointer-events-none"
              style={{ height: `${PACES[index % PACES.length] * 100}vh` }}
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}
