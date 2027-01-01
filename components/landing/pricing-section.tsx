import { Inter } from "next/font/google";
import {
  ArrowUpRight,
  Check,
  Clock,
  CreditCard,
  FileText,
  LifeBuoy,
  MailCheck,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

type PlanFeature = {
  icon: LucideIcon;
  text: string;
};

type Plan = {
  name: string;
  featured?: boolean;
  largeCta?: boolean;
  price: string;
  suffix: string;
  features: PlanFeature[];
  cta: { label: string; href: string };
};

/** Three-block pricing (Vercel-reference layout on reru tokens): $0.10 per
 *  1,000 emails checked on Pay as you go, no fixed plan. */
const PLANS: Plan[] = [
  {
    name: "Starter",
    largeCta: true,
    price: "$0",
    suffix: "forever free",
    features: [
      { icon: MailCheck, text: "Email validation for your lists" },
      { icon: ShieldCheck, text: "Spam checker placement test" },
      { icon: Zap, text: "Verify-in-action email check" },
      { icon: CreditCard, text: "No credit card required" },
    ],
    cta: { label: "Start free", href: "https://auth.reru.io/signup" },
  },
  {
    name: "Pay as you go",
    featured: true,
    largeCta: true,
    price: "$0.10",
    suffix: "1000 Emails",
    features: [
      { icon: MailCheck, text: "$0.10 per 1,000 emails checked" },
      { icon: ShieldCheck, text: "Spam checker tests as you go" },
      { icon: Clock, text: "Credits never expire" },
      { icon: CreditCard, text: "No subscription or monthly minimum" },
      { icon: Zap, text: "Higher API rate limits" },
    ],
    cta: { label: "Get started", href: "https://auth.reru.io/signup" },
  },
  {
    name: "Enterprise",
    largeCta: true,
    price: "Custom",
    suffix: "",
    features: [
      { icon: FileText, text: "Custom invoicing and contracts" },
      { icon: Zap, text: "Dedicated API rate limits" },
      { icon: ShieldCheck, text: "Volume pricing on checks" },
      { icon: LifeBuoy, text: "Priority support" },
    ],
    cta: { label: "Get a demo", href: "mailto:enterprise@reru.io" },
  },
];

type UnitPrice = {
  name: string;
  price: string;
  suffix: string;
  blurb: string;
};

const UNIT_PRICES: UnitPrice[] = [
  {
    name: "Email validation",
    price: "$0.10",
    suffix: "per 1,000 emails checked",
    blurb:
      "Each address is checked for syntax, mail-server records, disposable domains, and bounce signals.",
  },
  {
    name: "Spam checker",
    price: "$1",
    suffix: "per test",
    blurb:
      "One placement test sent across the mail apps in your test, so you can see where your mail lands.",
  },
  {
    name: "Email warmup",
    price: "$5",
    suffix: "per domain mailbox",
    blurb:
      "A gradual 28-day sending ramp for one mailbox, managed for you from foundation to full volume.",
  },
];

/** true renders a check, false renders an em dash, string renders as-is. */
const COMPARISON_ROWS: Array<{ label: string; values: Array<string | boolean> }> = [
  {
    label: "Email validation",
    values: ["Included", "$0.10 / 1,000 emails", "Volume pricing"],
  },
  {
    label: "Spam checker tests",
    values: ["Included placement test", "$1 per test", "Volume pricing"],
  },
  {
    label: "Email warmup",
    values: [false, "$5 / mailbox", "Volume pricing"],
  },
  {
    label: "Credits never expire",
    values: [false, true, true],
  },
  {
    label: "No subscription or monthly minimum",
    values: [true, true, "Custom contract"],
  },
  {
    label: "API Access",
    values: [false, true, "Dedicated limits"],
  },
  {
    label: "Custom invoicing & contracts",
    values: [false, false, true],
  },
  {
    label: "Support",
    values: ["Standard", "Standard", "Priority"],
  },
];

const TRUST_ITEMS: Array<{
  title: string;
  text: string;
  link?: string;
  shape: string;
}> = [
  {
    title: "Credits never expire",
    text: "Your balance does not reset at the end of a month.",
    shape: "Prism",
  },
  {
    title: "No subscription",
    text: "No fixed plan or monthly minimum to pay for.",
    shape: "Crystal",
  },
  {
    title: "Unused credits refundable",
    text: "Unused credits may be refunded — see the",
    link: "/legal/refund-policy",
    shape: "Facet",
  },
  {
    title: "Pay only per check",
    text: "You are charged for the checks you actually run.",
    shape: "Shard",
  },
];

/** Glass-shape artwork per trust box (light/dark pairs from public/* glass shapes). */
const SHAPE_BG: Record<string, string> = {
  Prism:
    "bg-[url('/Light%20glass%20shapes/Prism.png')] dark:bg-[url('/Dark%20glass%20shapes/Prism.png')]",
  Crystal:
    "bg-[url('/Light%20glass%20shapes/Crystal.png')] dark:bg-[url('/Dark%20glass%20shapes/Crystal.png')]",
  Facet:
    "bg-[url('/Light%20glass%20shapes/Facet.png')] dark:bg-[url('/Dark%20glass%20shapes/Facet.png')]",
  Shard:
    "bg-[url('/Light%20glass%20shapes/Shard.png')] dark:bg-[url('/Dark%20glass%20shapes/Shard.png')]",
};

export function PricingSection() {
  return (
    <div data-reveal>
      <h1 className="font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-pretty text-black dark:text-white sm:text-5xl sm:leading-[1.08] md:text-6xl">
        Validate at scale,
        <br />
        pay only per check.
      </h1>

      <div className="mt-12 grid border-t border-black/10 md:grid-cols-3 dark:border-white/10">
        {PLANS.map((plan, index) => (
          <article
            key={plan.name}
            className={`relative flex flex-col px-0 pt-6 pb-10 md:px-6 lg:px-8 ${
              plan.featured
                ? "bg-white text-black dark:bg-white dark:text-black"
                : ""
            } ${
              index > 0
                ? `border-t md:border-t-0 md:border-l ${
                    plan.featured
                      ? "border-black/10 dark:border-black/10"
                      : "border-black/10 dark:border-white/10"
                  }`
                : "md:pl-0"
            }`}
          >
            <h2
              className={`font-[family-name:var(--font-manrope)] text-base font-medium tracking-tight ${
                plan.featured ? "text-black" : "text-black dark:text-white"
              }`}
            >
              {plan.name}
            </h2>

            <p className="mt-3 flex items-baseline gap-2">
              <span
                className={`${inter.className} text-6xl font-normal tracking-tight sm:text-7xl ${
                  plan.featured
                    ? "text-[#0052FF]"
                    : "text-black dark:text-white"
                }`}
              >
                {plan.price}
              </span>
              {plan.suffix ? (
                <span
                  className={`text-sm ${
                    plan.featured
                      ? "text-black/45"
                      : "text-black/45 dark:text-white/45"
                  }`}
                >
                  {plan.suffix}
                </span>
              ) : null}
            </p>

            <div
              className={`mt-8 border-t pt-6 ${
                plan.featured
                  ? "border-black/10"
                  : "border-black/10 dark:border-white/10"
              }`}
            >
              <ul className="space-y-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature.text}
                    className={`flex items-center gap-2.5 text-base ${
                      plan.featured
                        ? "text-black/70"
                        : "text-black/70 dark:text-white/70"
                    }`}
                  >
                    <feature.icon
                      className={`size-5 shrink-0 ${
                        plan.featured
                          ? "text-black/50"
                          : "text-black/50 dark:text-white/50"
                      }`}
                      strokeWidth={1.25}
                      aria-hidden
                    />
                    <span>{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-10">
              <a
                href={plan.cta.href}
                className={`group inline-flex items-center justify-center gap-1.5 bg-[#0052FF] font-[family-name:var(--font-overused-grotesk)] font-normal tracking-tight text-white transition-colors hover:bg-[#0047db] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] ${
                  plan.largeCta
                    ? "h-10 px-5 text-base dark:hover:bg-[#0047db]"
                    : "h-7 px-3 text-[13px] dark:bg-white dark:text-black dark:hover:bg-white/90"
                }`}
              >
                {plan.cta.label}
                <ArrowUpRight
                  className={`text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    plan.largeCta ? "size-5" : "size-3.5 dark:text-[#0052FF]"
                  }`}
                  aria-hidden
                />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* How pricing works: per-product unit prices */}
        <div className="mt-20 sm:mt-24 md:mt-32">
          <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-medium tracking-tight text-black dark:text-white sm:text-3xl">
            How pricing works
          </h2>
          <div className="relative mt-8 grid md:grid-cols-3">
            <span
              aria-hidden
              className="absolute -inset-x-4 top-0 h-px"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
              }}
            />
            {UNIT_PRICES.map((unit, index) => (
              <div
                key={unit.name}
                className={`pt-6 pb-10 md:px-6 lg:px-8 ${
                  index > 0
                    ? "border-t border-dotted border-black/25 md:border-t-0 md:border-l dark:border-white/25"
                    : "md:pl-0"
                }`}
              >
                <h3 className="font-[family-name:var(--font-manrope)] text-xl font-medium tracking-tight text-black dark:text-white">
                  {unit.name}
                </h3>
                <p className="mt-2 flex items-baseline gap-2">
                  <span
                    className={`${inter.className} text-4xl font-normal tracking-tight text-black dark:text-white`}
                  >
                    {unit.price}
                  </span>
                  <span className="text-sm text-black/45 dark:text-white/45">
                    {unit.suffix}
                  </span>
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-black/55 dark:text-white/55">
                  {unit.blurb}
                </p>
              </div>
            ))}
            <span
              aria-hidden
              className="absolute -inset-x-4 bottom-0 h-px"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
              }}
            />
          </div>
        </div>

        {/* Plan comparison */}
        <div className="mt-20 py-10 sm:mt-24 sm:py-12 md:mt-32">
          <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-medium tracking-tight text-black dark:text-white sm:text-3xl">
            Compare plans
          </h2>
          <div className="mt-8 overflow-x-auto border-t border-black/10 dark:border-white/10">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="py-4 pr-6 align-bottom font-normal text-black/45 dark:text-white/45"
                  >
                    Included
                  </th>
                  {PLANS.map((plan) => (
                    <th key={plan.name} scope="col" className="px-6 py-4 align-bottom">
                      <span
                        className={`block font-[family-name:var(--font-manrope)] text-base font-medium tracking-tight ${
                          plan.featured
                            ? "text-[#0052FF]"
                            : "text-black dark:text-white"
                        }`}
                      >
                        {plan.name}
                      </span>
                      <span
                        className={`${inter.className} mt-1 block text-sm font-normal text-black/45 dark:text-white/45`}
                      >
                        {plan.price}
                        {plan.suffix ? ` · ${plan.suffix}` : ""}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.label}
                    className="border-t border-black/10 dark:border-white/10"
                  >
                    <th
                      scope="row"
                      className="py-3.5 pr-6 font-normal text-black/70 dark:text-white/70"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={i}
                        className="px-6 py-3.5 text-black/70 dark:text-white/70"
                      >
                        {value === true ? (
                          <>
                            <span className="sr-only">Included</span>
                            <Check
                              className="size-4 text-[#0052FF]"
                              strokeWidth={1.5}
                              aria-hidden
                            />
                          </>
                        ) : value === false ? (
                          <span className="text-black/35 dark:text-white/35">
                            <span className="sr-only">Not included</span>
                            <span aria-hidden>—</span>
                          </span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Trust strip: bento-style boxes (solutions-bento surfaces) */}
        <div className="mt-20 grid gap-3 sm:mt-24 sm:grid-cols-2 md:mt-32 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="relative flex aspect-square flex-col overflow-hidden bg-[#FAFAFA] p-5 sm:p-6 dark:bg-[#0D0F14]"
            >
              <div
                aria-hidden
                className={`absolute -right-20 -bottom-20 size-72 bg-contain bg-no-repeat opacity-90 ${SHAPE_BG[item.shape]}`}
              />
              <div className="relative">
                <h3 className="font-[family-name:var(--font-manrope)] text-lg font-medium tracking-tight text-black dark:text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-black/55 dark:text-white/55">
                  {item.text}
                  {item.link ? (
                    <>
                      {" "}
                      <a
                        href={item.link}
                        className="underline underline-offset-4 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] dark:hover:text-white"
                      >
                        Refund Policy
                      </a>
                      .
                    </>
                  ) : null}
                </p>
              </div>
            </div>
          ))}
        </div>
    </div>
  );
}
