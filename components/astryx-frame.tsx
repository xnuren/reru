"use client";

import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { ThemeNestingContext } from "../node_modules/@astryxdesign/core/dist/theme/Theme.js";
import { themes } from "@/astryx-themes";
import { cn } from "@/lib/utils";

/**
 * Scoped Astryx neutral theme. Marked nested so it does not stamp
 * data-astryx-theme onto <html> and restyle the rest of the landing page.
 */
export function AstryxFrame({
  mode,
  className,
  children,
}: {
  mode: "light" | "dark";
  className?: string;
  children: ReactNode;
}) {
  return (
    <ThemeNestingContext.Provider value={true}>
      <Theme theme={themes.neutral} mode={mode}>
        <div className={cn(className)}>{children}</div>
      </Theme>
    </ThemeNestingContext.Provider>
  );
}
