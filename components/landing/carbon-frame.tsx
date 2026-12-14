"use client";

import type { ReactNode } from "react";
import { Theme } from "@carbon/react";

export function CarbonFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Theme theme="g100" className={className}>
      {children}
    </Theme>
  );
}
