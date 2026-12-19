"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Unrolls its child in place from the left edge (3D rotateY around the
 * left edge) the first time it enters the viewport on scroll. The child
 * never moves from its final position. Reduced motion: no transition.
 */
export function RevealFromLeft({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative z-10 transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      style={
        shown
          ? {
              transform: "perspective(700px) rotateY(0deg)",
              transformOrigin: "left center",
              opacity: 1,
            }
          : {
              transform: "perspective(700px) rotateY(72deg)",
              transformOrigin: "left center",
              opacity: 0,
            }
      }
    >
      {children}
    </div>
  );
}
