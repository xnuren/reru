import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import Footer01 from "@/components/ui/footer-01";

const PLANS = [
  {
    name: "Free",
    audience: "for trying reru",
    price: "$0",
    unit: "/month",
    features: ["100 checks / month", "Syntax + MX checks", "1 spam test / month"],
  },
  {
    name: "Starter",
    audience: "for occasional sends",
    price: "$1",
    unit: "per check run",
    features: ["Pay per run", "Disposable + catch-all", "CSV export", "Cron tests"],
  },
  {
    name: "Growth",
    audience: "for weekly senders",
    price: "$49",
    unit: "/mo billed annually",
    features: ["10,000 credits / month", "All validation checks", "Warmup scheduling", "API + MCP access"],
  },
  {
    name: "Scale",
    audience: "for mission-critical mail",
    price: "Custom",
    unit: "billed annually",
    features: ["Pre-warmed inboxes", "Placement tests", "Dedicated support"],
  },
] as const;

export default function PricingPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="relative bg-[#05070D]">
          <div className="relative mx-auto w-full max-w-[1660px] border-x border-white/10">
            <div className="mx-auto w-full max-w-[1860px] px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-32">
              <p className="text-[11px] font-medium tracking-[0.16em] text-white/45 uppercase">
                Pricing
              </p>
              <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-manrope)] text-5xl font-medium tracking-tight text-pretty text-white">
                Pay for the emails you validate, not for a plan you might never use up.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/55">
                Run validation checks for just $1 each run — no subscription required. Pay only
                for the runs you make.
              </p>

              <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {PLANS.map((plan) => (
                  <div key={plan.name} className="flex flex-col bg-[#171717] p-6">
                    <h2 className="text-sm font-medium text-white">{plan.name}</h2>
                    <p className="mt-0.5 text-sm text-white/50">{plan.audience}</p>
                    <p className="mt-6 font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-white">
                      {plan.price}
                      <span className="ml-1 align-middle text-sm font-normal text-white/45">
                        {plan.unit}
                      </span>
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {plan.features.map((feature) => (
                        <span
                          key={feature}
                          className="border border-white/15 px-2 py-1 text-xs whitespace-nowrap text-white/70"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-8">
                      <Link
                        href="/#verify"
                        className="inline-flex items-center gap-1.5 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-white/90"
                      >
                        Get started
                        <ArrowUpRight className="size-4 text-[#0052ff]" aria-hidden />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="relative bg-[#05070D]">
        <div className="relative mx-auto w-full max-w-[1660px] border-x border-white/10">
          <Footer01 />
        </div>
      </div>
      <ScrollReveal />
    </div>
  );
}
