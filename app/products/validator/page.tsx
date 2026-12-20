import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Archivo_Narrow } from "next/font/google";
import {
  ArrowUpRight,
  ChevronRight,
  Droplets,
  Mail,
  Send,
  Wifi,
} from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { SectionVerticals } from "@/components/landing/section-verticals";
import { ValidatorChecks } from "@/components/landing/validator-checks";
import {
  ValidatorBento,
  type ValidatorBentoData,
} from "@/components/landing/validator-bento";
import { RevealFromLeft } from "@/components/landing/reveal-from-left";
import RodBackground from "@/components/landing/rod-background";
import { FaqSection } from "@/components/landing/faq-section";
import { Terminal } from "@lucasmarkes/hairline/react";
import { NumberTicker } from "@/components/ui/number-ticker";
import Footer01 from "@/components/ui/footer-01";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
export const metadata: Metadata = {
  title: "Email Validator — reru.io",
  description:
    "Validate email addresses for $1 per run: syntax, MX, disposable and catch-all checks in one pass, with API integration and pay-as-you-go pricing.",
};

const STATS = [
  { value: 4.8, decimals: 1, suffix: "M", label: "Emails Validated" },
  { value: 543, decimals: 0, suffix: "ms", label: "Median Verdict Time" },
  { value: 24, decimals: 0, suffix: "K", label: "Placement Tests" },
] as const;

const VALIDATOR_FAQS = [
  {
    q: "How accurate is email validation?",
    a: "We check each address several ways — its format, its mail server records, whether it is a temporary address, and whether the domain accepts all mail. No check can guarantee delivery or stop every bounce, and results can change over time.",
  },
  {
    q: "What does one credit cover?",
    a: "One validation credit covers 1,000 emails. Credits cost $1 each, never expire, and there is no fixed plan — you only pay for the checks you actually run.",
  },
  {
    q: "How long does a large list take?",
    a: "It depends on the size of your list and how quickly each mail server responds. As a guide, checking 10,000 addresses takes about 3 minutes.",
  },
  {
    q: "Can I use the validator in my own tools?",
    a: "Yes. Connect through our API and validate at signup, import, or send time. API checks use your validation credits with no separate API fee, and API access needs a paid credit balance.",
  },
  {
    q: "Is my email list safe?",
    a: "Check data is encrypted and automatically deleted within 10 days unless you ask us to keep it. Our service providers may process submitted addresses under their own retention policies, and payment details are handled by payment providers, not stored by Reru.",
  },
  {
    q: "Will this stop every bounce?",
    a: "No. Validation lowers your risk by removing addresses that look invalid before you send, but bounces can still happen. It is worth re-checking before each big send, because results can change.",
  },
] as const;

const VALIDATOR_BENTO: ValidatorBentoData = {
  headingLines: ["Cheapest, most accurate,", "pay as you go."],
  featured: {
    titleStrong: "1 Click Integration",
    titleMuted: "Across Multiple Email Platforms.",
    integrations: [
      { name: "WordPress", iconSrc: "/logos/integrations/wordpress.svg" },
      { name: "Zapier", iconSrc: "/logos/integrations/zapier.svg" },
      { name: "HubSpot", iconSrc: "/logos/integrations/hubspot.svg" },
      { name: "Mailchimp", iconSrc: "/logos/providers/mailchimp.svg" },
      { name: "MailerLite", icon: Mail },
      { name: "ActiveCampaign", icon: ChevronRight },
      { name: "Mailjet", icon: Send },
      { name: "Brevo", iconSrc: "/logos/providers/brevo.svg" },
      { name: "Drip", icon: Droplets },
      { name: "Klaviyo", icon: Wifi },
    ],
  },
  apiCard: {
    titleStrong: "Connect Validator Using API.",
    titleMuted: "In your code, in minutes \u2014 read the API docs and validate at signup, import, or send time.",
    languages: [
      {
        id: "nodejs",
        name: "Node.js",
        iconSrc: "/logos/integrations/nodejs.svg",
      },
      {
        id: "php",
        name: "PHP",
        iconSrc: "/logos/integrations/php.svg",
      },
      {
        id: "rust",
        name: "Rust",
        iconSrc: "/logos/integrations/rust.svg",
      },
      {
        id: "go",
        name: "Go",
        iconSrc: "/logos/integrations/go.svg",
      },
      {
        id: "java",
        name: "Java",
        iconSrc: "/logos/integrations/java.svg",
      },
      {
        id: "ruby",
        name: "Ruby",
        iconSrc: "/logos/integrations/ruby.svg",
      },
      {
        id: "python",
        name: "Python",
        iconSrc: "/logos/integrations/python.svg",
      },
      {
        id: "cli",
        name: "CLI",
      },
    ],
  },
  mcp: {
    titleStrong: "Using AI To Integrate?",
    titleMuted: "Use Our MCP or Connect with your agent.",
    agents: [
      { name: "Gemini", iconSrc: "/logos/ai/gemini.svg" },
      { name: "Cursor", iconSrc: "/logos/ai/cursor.svg" },
      { name: "Codex", iconSrc: "/logos/ai/openai.svg" },
      { name: "Claude Code", iconSrc: "/logos/ai/claude.svg" },
      { name: "Grok" },
    ],
    mcpLabel: "MCP",
  },
  accuracy: {
    value: "97%",
    titleStrong: "Emails verified,",
    titleMuted: "97% accurate.",
  },
  header: {
    titleStrong: "97% accurate.",
    titleMuted: "Every email verified.",
  },
};

/** Horizontal dotted rule used between sections (2px dots, 8px pitch). */
const DOTTED_RULE_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
} as const;

/** Two detached segments with a 3px gap: black text segment + blue arrow square. */
function SegmentedCta() {
  return (
    <Link
      href="/pricing"
      className="group inline-flex items-stretch gap-[3px] font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight"
    >
      <span className="inline-flex h-10 items-center bg-black px-4 text-white transition-colors group-hover:bg-black/85 dark:bg-white dark:text-black dark:group-hover:bg-white/90">
        Start validating free
      </span>
      <span className="inline-flex h-10 w-10 items-center justify-center bg-[#0052FF] text-white transition-colors group-hover:bg-[#0047db]">
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </Link>
  );
}

export default function ValidatorPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <div className="relative bg-white dark:bg-[#05070D]">
          <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
            <div className="relative mx-auto w-full max-w-[1860px] px-5 sm:px-8 md:px-10">

              {/* Hero */}
              <section className="relative -mx-5 flex min-h-[calc(100svh_-_2.2rem)] flex-col px-5 pt-24 pb-16 sm:-mx-8 sm:px-8 sm:pt-28 sm:pb-20 md:-mx-10 md:px-10 md:pt-36 md:pb-24">
                <div aria-hidden className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2">
                  <RodBackground bg="bg-white dark:bg-[#05070D]" className="z-0" />
                </div>
                <div
                  data-reveal
                  className="relative order-1 mt-auto lg:order-2 left-1/2 w-screen -translate-x-1/2"
                >
                  <div className="md:max-w-[50vw]">
                    <div className="border-b border-black/15 dark:border-white/15">
                      <div className="overflow-hidden px-6 pt-5 pb-4 sm:px-8 sm:pb-5">
                        <h1 className="font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-black dark:text-white sm:text-4xl sm:leading-[1.08]">
                          Email validation that costs less and catches more.
                        </h1>
                      </div>
                    </div>
                    <div className="px-6 py-4 sm:px-8">
                      <SegmentedCta />
                    </div>
                  </div>
                </div>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px"
                  style={DOTTED_RULE_STYLE}
                />
              </section>

              <div className="relative">
                <SectionVerticals />

                {/* Stats band */}
                <section
                  aria-label="Validator in numbers"
                  className="relative -mx-5 bg-gradient-to-b from-[#F2F2F2] to-white px-5 pt-16 pb-24 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10 dark:from-[#0D0F14] dark:to-[#05070D]"
                >
                  <dl
                    data-reveal
                    className="mx-auto flex w-full max-w-[1200px] flex-col sm:flex-row"
                  >
                    {STATS.map((stat) => (
                      <div
                        key={stat.label}
                        className="grid flex-1 grid-rows-[auto_20px_1fr]"
                      >
                        {/* top: number, with vertical line segment on the left */}
                        <dt className="border-l border-black/25 px-6 pt-8 pb-5 text-5xl font-normal tracking-tight text-black sm:text-6xl lg:text-7xl dark:border-white/25 dark:text-white">
                          <NumberTicker
                            value={stat.value}
                            decimalPlaces={stat.decimals}
                            className="font-normal tracking-tight text-black dark:text-white"
                          />
                          {stat.suffix}
                        </dt>

                        {/* middle: dot on the line + horizontal rule (gap in vertical line) */}
                        <div aria-hidden className="relative">
                          <span className="absolute top-1/2 left-0 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/30 dark:bg-white/35" />
                          <span className="absolute top-1/2 right-3 left-3 h-px bg-black/25 dark:bg-white/25" />
                        </div>

                        {/* bottom: label, with vertical line segment continuing */}
                        <dd className="border-l border-black/25 px-6 pt-5 pb-16 text-base font-normal text-black dark:border-white/25 dark:text-white">
                          {stat.label}
                        </dd>
                      </div>
                    ))}

                    {/* closing right edge (same line + dot structure) */}
                    <div aria-hidden className="hidden w-0 grid-rows-[auto_20px_1fr] sm:grid">
                      <div className="border-l border-black/25 pt-8 pb-5 dark:border-white/25">
                        <span className="invisible block text-5xl sm:text-6xl lg:text-7xl">0</span>
                      </div>
                      <div className="relative">
                        <span className="absolute top-1/2 left-0 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/30 dark:bg-white/35" />
                      </div>
                      <div className="border-l border-black/25 dark:border-white/25" />
                    </div>
                  </dl>
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px"
                    style={DOTTED_RULE_STYLE}
                  />
                </section>

              {/* Featured benefits bento: cheapest / most accurate / pay as you go */}
              <ValidatorBento data={VALIDATOR_BENTO} />

              {/* Checks breakdown — scroll-activated rows on a gradient */}
              <ValidatorChecks />

              {/* API integration */}
              <section
                id="api"
                className="relative scroll-mt-10 overflow-hidden bg-[#F4F4F5] pt-10 sm:pt-12 md:pt-14 lg:pt-0 dark:bg-[#0D0F14]"
                aria-label="API integration"
              >
                <div className="relative grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
                  <div data-reveal className="flex h-full flex-col justify-between lg:pt-[108px]">
                    <div className="pl-4 sm:pl-6">
                    <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-pretty text-black dark:text-white sm:text-5xl sm:leading-[1.08] md:text-6xl md:leading-[1.04]">
                      API integration in one call.
                    </h2>
                    <p
                      className={`${archivoNarrow.className} mt-4 max-w-md text-sm leading-relaxed tracking-[0.02em] text-black/55 uppercase dark:text-white/60`}
                    >
                      Validate at signup, at import, or at send time — one endpoint, full verdict
                      payload.
                    </p>
                    </div>
                    <RevealFromLeft>
                      <Link
                        href="/pricing"
                        className="group mt-8 inline-flex items-stretch gap-[3px] font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight"
                      >
                        <span className="inline-flex h-[72px] items-center bg-white px-[30px] text-[27px] text-black transition-colors group-hover:bg-white/90 dark:bg-black dark:text-white dark:group-hover:bg-black/85">
                          Get an API key
                        </span>
                        <span className="inline-flex h-[72px] w-[72px] items-center justify-center bg-white text-[#0052FF] transition-colors group-hover:bg-white/90 dark:bg-black dark:text-[#7aa5ff] dark:group-hover:bg-black/85">
                          <ArrowUpRight
                            aria-hidden
                            className="size-[30px] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </Link>
                    </RevealFromLeft>
                  </div>

                  <div
                    data-reveal
                    className="mx-auto w-full max-w-[760px] self-end lg:-mr-10 lg:-mb-10"
                    style={
                      {
                        "--hairline-plate": "var(--api-grey)",
                        "--hairline-hi": "var(--hl-hi)",
                        "--hairline-edge": "var(--hl-edge)",
                        "--hairline-mid": "var(--hl-mid)",
                        "--hairline-lo": "var(--hl-lo)",
                      } as CSSProperties
                    }
                  >
                    <Terminal
                      theme="dark"
                      play
                      label="Terminal window: move the pointer up and down to scroll its history rows"
                    />
                  </div>
                </div>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px"
                  style={DOTTED_RULE_STYLE}
                />
              </section>
              </div>
            </div>

            {/* FAQ — same design as the home page FAQ */}
            <div className="relative">
              <FaqSection faqs={VALIDATOR_FAQS} />
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px"
                style={DOTTED_RULE_STYLE}
              />
            </div>
          </div>
        </div>
      </main>
      <div className="relative bg-white dark:bg-[#05070D]">
        <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
          <Footer01 />
        </div>
      </div>
      <ScrollReveal />
    </div>
  );
}
