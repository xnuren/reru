
import { Chivo_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

const chivoMono = Chivo_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});
function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className="size-8 text-[#0052ff] transition-colors group-hover:text-white"
      fill="none"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** Two linked blocks. */
function ApiIcon() {
  return (
    <LineIcon>
      <rect x="11" y="11" width="17" height="17" rx="5" stroke="currentColor" strokeOpacity={0.45} />
      <rect x="4" y="4" width="17" height="17" rx="5" stroke="currentColor" fill="currentColor" fillOpacity={0.1} />
      <path d="M10 9.500l3 3-3 3" stroke="currentColor" />
    </LineIcon>
  );
}

/** A metered slice. */
function PricingIcon() {
  return (
    <LineIcon>
      <path d="M14.500 6a11.500 11.500 0 1 0 11.500 11.500H14.500z" stroke="currentColor" strokeOpacity={0.45} />
      <path d="M18 2.500A11.500 11.500 0 0 1 29.500 14H18z" stroke="currentColor" fill="currentColor" fillOpacity={0.1} />
    </LineIcon>
  );
}

/** A repeating loop. */
function CronIcon() {
  return (
    <LineIcon>
      <circle cx="16" cy="16" r="7" stroke="currentColor" strokeOpacity={0.45} />
      <path d="M28 16a12 12 0 1 1-12-12" stroke="currentColor" />
      <circle cx="23.500" cy="6.600" r="2.500" stroke="currentColor" fill="currentColor" fillOpacity={0.1} />
      <path d="M16 12.500V16h3.500" stroke="currentColor" strokeOpacity={0.45} />
    </LineIcon>
  );
}

/** Accelerating chevrons. */
function SpeedIcon() {
  return (
    <LineIcon>
      <path d="M4 8l8 8-8 8" stroke="currentColor" strokeOpacity={0.45} />
      <path d="M11 8l8 8-8 8" stroke="currentColor" strokeOpacity={0.45} />
      <path d="M18 6h1.500l9 8.600a2 2 0 0 1 0 2.800l-9 8.600H18l7-10z" stroke="currentColor" fill="currentColor" fillOpacity={0.1} />
    </LineIcon>
  );
}

/** A message landing in a tray. */
function PlacementIcon() {
  return (
    <LineIcon>
      <path d="M4 18h6.500a5.500 5.500 0 0 0 11 0H28v5.500a4.500 4.500 0 0 1-4.500 4.500h-15A4.500 4.500 0 0 1 4 23.500z" stroke="currentColor" strokeOpacity={0.45} />
      <rect x="11.500" y="3.500" width="9" height="9" rx="2.500" transform="rotate(45 16 8)" stroke="currentColor" fill="currentColor" fillOpacity={0.1} />
      <path d="M16 17v2" stroke="currentColor" />
    </LineIcon>
  );
}

const FEATURES = [
  {
    Icon: ApiIcon,
    title: "API Automation",
    body: "Run checks from your pipeline, terminal, or AI assistant with one API call. Get each result in the response.",
  },
  {
    Icon: PricingIcon,
    title: "Pay as you go",
    body: "No fixed plan. Credits never expire. Pay only for what you use.",
  },
  {
    Icon: CronIcon,
    title: "Recurring checks",
    body: "Re-check your lists and domains on a schedule to catch addresses that have gone bad.",
  },
  {
    Icon: SpeedIcon,
    title: "Every check, one pass",
    body: "Syntax, MX records, disposable status, and catch-all behavior, all checked in a single run.",
  },
  {
    Icon: PlacementIcon,
    title: "Inbox Placement Tests",
    body: "Send to seed accounts to see whether messages land in the inbox, a secondary tab, or spam. Results aren't available in the demo yet.",
  },
] as const;

export function PlatformFeatures() {
  return (
    <div data-reveal id="product" className="mt-20 scroll-mt-10 sm:mt-24 md:mt-32">
      <h2 className="ml-8 max-w-4xl font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-pretty text-black dark:text-white sm:text-4xl sm:leading-[1.08] md:text-5xl md:leading-[1.06]">
        Built for teams that live in the inbox
      </h2>

      <div className="relative mx-6 mt-12 grid grid-cols-1 gap-0.5 sm:grid-cols-2 md:gap-[3px] lg:grid-cols-3 lg:grid-rows-[repeat(2,auto)]">

        {/* Featured intro card */}
        <a
          href="/products/validator"
          className="group relative flex min-h-[210px] flex-col rounded-[18px] bg-[#0052ff] p-6"
        >
          <div>
            <h3 className="text-lg font-medium tracking-tight text-white">
              Clean lists. Better delivery.
            </h3>
            <p className="mt-1 text-sm text-white">
              Validate addresses and test deliverability.
            </p>
          </div>

          <span className="mt-auto inline-flex h-7 w-max items-center justify-center gap-1.5 bg-white px-3 font-[family-name:var(--font-overused-grotesk)] text-lg font-normal tracking-tight text-black">
            Learn more
            <ArrowUpRight
              className="size-4 text-[#0052ff] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </span>
        </a>

        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="group relative flex min-h-[210px] flex-col bg-[#F4F4F5] dark:bg-[#0D0F14] p-6 transition-colors hover:bg-[#0052ff] dark:hover:bg-[#0052FF]"
          >
            <feature.Icon />

            <div className="mt-auto pt-10">
              <h3
                className={`text-lg font-normal tracking-tight text-black uppercase dark:text-white transition-colors group-hover:text-white ${chivoMono.className}`}
              >
                {feature.title}
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-relaxed text-black/55 dark:text-white/55 transition-colors group-hover:text-white/85">
                {feature.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
