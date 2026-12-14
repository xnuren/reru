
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
    body: "Run checks from your pipeline, terminal or AI assistant with one API call — keys in seconds, verdicts in the same payload.",
  },
  {
    Icon: PricingIcon,
    title: "Pay as you Go Pricing",
    body: "Run validation checks for just $1 each run with no subscription. Pay only for the runs you make, and keep the clean export either way.",
  },
  {
    Icon: CronIcon,
    title: "Run Cron Tests",
    body: "Schedule recurring checks on your lists and domains, so new addresses are re-validated automatically before they can bounce.",
  },
  {
    Icon: SpeedIcon,
    title: "Validate Emails in 543ms",
    body: "Syntax, MX, disposable and catch-all verdicts come back in a median of 543ms — fast enough to check at send time.",
  },
  {
    Icon: PlacementIcon,
    title: "Inbox Placement Tests",
    body: "Seed tests across providers show where mail actually lands — primary inbox, promotions, or spam — in real time.",
  },
] as const;

/*
 * Desktop grid lines.
 *
 * Layout: 3 columns × 2 rows.
 * Gap: 20px.
 * Padding: 20px.
 *
 * Every boundary has a parallel pair of dotted lines
 * separated by 19px, including the outer edges.
 */

const H_LINES = [
  "0px",
  "19px",
  "calc(50% - 10px)",
  "calc(50% + 9px)",
  "calc(100% - 20px)",
  "calc(100% - 1px)",
];

const V_LINES = [
  "0px",
  "19px",
  "calc((100% - 80px) / 3 + 20px)",
  "calc((100% - 80px) / 3 + 39px)",
  "calc((200% - 160px) / 3 + 40px)",
  "calc((200% - 160px) / 3 + 59px)",
  "calc(100% - 20px)",
  "calc(100% - 1px)",
];



function GridLines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden lg:block text-white/20"
    >
      {/* Horizontal dashed lines */}
      {H_LINES.map((top) => (
        <span
          key={`h-${top}`}
          className="absolute inset-x-0 h-px"
          style={{
            top,
            backgroundImage:
              "repeating-linear-gradient(to right, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)",
          }}
        />
      ))}

      {/* Vertical dashed lines */}
      {V_LINES.map((left) => (
        <span
          key={`v-${left}`}
          className="absolute inset-y-0 w-px"
          style={{
            left,
            backgroundImage:
              "repeating-linear-gradient(to bottom, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)",
          }}
        />
      ))}
    </div>
  );
}



export function PlatformFeatures() {
  return (
    <div data-reveal id="product" className="mt-20 scroll-mt-10 sm:mt-24 md:mt-32">
      <h2 className="max-w-4xl font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-pretty text-white sm:text-4xl sm:leading-[1.08] md:text-5xl md:leading-[1.06]">
        Built for teams who live in the inbox
      </h2>

      <div className="relative mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:gap-5 lg:p-5">
        <GridLines />

        {/* Featured intro card */}
        <a
          href="#pricing"
          className="group relative flex min-h-[210px] flex-col rounded-[18px] bg-[#0052ff] p-6"
        >
          <div>
            <h3 className="text-lg font-medium tracking-tight text-white">
              A new way to send
            </h3>
            <p className="mt-1 text-sm text-white">
              What sets reru apart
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
            className="group relative flex min-h-[210px] flex-col bg-[#0D0F14] p-6 transition-colors hover:bg-[#0052ff]"
          >
            <feature.Icon />

            <div className="mt-auto pt-10">
              <h3
                className={`text-lg font-normal tracking-tight text-white uppercase ${chivoMono.className}`}
              >
                {feature.title}
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/55 transition-colors group-hover:text-white/85">
                {feature.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
