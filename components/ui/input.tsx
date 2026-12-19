import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full rounded-none border-0 bg-black/[0.04] px-3 py-2 text-sm text-black shadow-none transition-colors outline-none placeholder:text-black/35 focus-visible:ring-2 focus-visible:ring-[#0052ff] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-white/35",
        className
      )}
      {...props}
    />
  );
}

export { Input };
