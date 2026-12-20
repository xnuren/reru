import { Geist } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export function StartTrialSection() {
  return (
    <section
      aria-label="Start free trial"
      className="relative bg-white dark:bg-[#05070D]"
    >
      {/* Fade the frame's side borders into the background across this
          section instead of letting them cut straight through */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent dark:from-[#05070D] sm:w-24" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent dark:from-[#05070D] sm:w-24" />
      <div
        data-reveal
        className="mx-auto w-full max-w-[1860px] px-5 pt-16 pb-28 text-center sm:px-8 sm:pt-20 sm:pb-32 md:px-10 md:pt-24 md:pb-36"
      >
        <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-pretty text-black dark:text-white sm:text-5xl sm:leading-[1.08] md:text-6xl md:leading-[1.04]">
          Not sure?{" "}
          <a
            href="https://auth.reru.io/signup"
            className="text-[#0052FF] transition-colors hover:text-[#7AA5FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0052FF] dark:text-[#7AA5FF] dark:hover:text-[#7AA5FF]"
          >
            Start free trial
          </a>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-snug text-pretty text-black/45 dark:text-white/45 sm:text-xl">
          We provide starter products you can try free, so you can start and test
          how everything works. Start building for free — no credit card required.
        </p>
        <div className={`${geist.className} mt-8 flex flex-wrap justify-center gap-2`}>
          <Button
            size="sm"
            nativeButton={false}
            render={<a href="#verify-action" />}
            className="group relative h-9 min-w-0 shrink-0 justify-center gap-2 bg-[#EAF1FF] px-4 text-base font-medium uppercase tracking-[0.04em] text-black shadow-none transition-colors hover:bg-[#0052FF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] dark:bg-[#0052FF]/20 dark:text-white dark:hover:bg-[#0052FF] sm:h-10 sm:px-5 sm:text-lg"
          >
            Check an email
            <ArrowUpRightNudge className="text-black transition-colors group-hover:text-white dark:text-white" />
          </Button>
          <Button
            size="sm"
            nativeButton={false}
            render={<a href="https://auth.reru.io/signup" />}
            className="group relative h-9 min-w-0 shrink-0 justify-center gap-2 bg-black/[0.04] px-4 text-base font-normal uppercase tracking-[0.04em] text-black/60 shadow-none transition-colors hover:bg-black/[0.08] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] dark:bg-white/[0.06] dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white sm:h-10 sm:px-5 sm:text-lg"
          >
            Start Free Trial
          </Button>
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
