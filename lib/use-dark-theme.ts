"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the `.dark` class on <html> (set pre-paint by the inline script in
 * app/layout.tsx from prefers-color-scheme, and kept in sync on OS changes).
 * For the few places that need the theme in JS (canvas palettes, inline
 * gradient strings) rather than Tailwind `dark:` classes or CSS variables.
 */
export function useDarkTheme() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const el = document.documentElement;
    const update = () => setDark(el.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return dark;
}
