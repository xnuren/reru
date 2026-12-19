"use client";

// Tooltip from Blank by Craftwork (via craftwork.design), adapted for reru:
// square corners and a hairline border to match the project radius system.

import * as React from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function TooltipProvider({
  delayDuration = 150,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  );
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  );
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      {/* `data-inverted` re-points the popover roles at the inverted pair, so
          the title and description keep their contrast. */}
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        data-inverted=""
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-fit max-w-xs rounded-none border border-black/10 bg-popover px-3 py-1.5 text-xs text-pretty text-popover-foreground dark:border-white/15",
          "data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 origin-(--radix-tooltip-content-transform-origin) duration-100 ease-out motion-reduce:animate-none!",
          "data-[side=bottom]:slide-in-from-top-[2px] data-[side=left]:slide-in-from-right-[2px] data-[side=right]:slide-in-from-left-[2px] data-[side=top]:slide-in-from-bottom-[2px]",
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}

function TooltipTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tooltip-title"
      className={cn("font-medium", className)}
      {...props}
    />
  );
}

function TooltipDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tooltip-description"
      className={cn("mt-0.5 text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Tooltip,
  TooltipContent,
  TooltipDescription,
  TooltipProvider,
  TooltipTitle,
  TooltipTrigger,
};
