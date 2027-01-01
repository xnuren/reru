// DISABLED: Domain Warmup page — everything warmup-related below is commented
// out while warmup is off. Only the site shell (header/footer) still renders.
// import type { Metadata } from "next";
import { SiteHeader } from "@/components/landing/site-header";
// import { WarmupCuboidHero } from "@/components/landing/warmup-cuboid-hero";
// import { FaqSection } from "@/components/landing/faq-section";
// import { WarmupBentoSection } from "@/components/landing/warmup-bento-section";
// import { WarmupSpotlightSection } from "@/components/landing/warmup-spotlight-section";
// import { WarmupProcessSection } from "@/components/landing/warmup-process-section";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import Footer01 from "@/components/ui/footer-01";

/*
export const metadata: Metadata = {
  title: "Domain Warmup — reru.io",
  description:
    "Warm up a new sending domain with gradual, engaged mail over days, so providers learn to trust it before a campaign does.",
};
*/

/*
// Horizontal dotted rule used between sections (2px dots, 8px pitch).
const DOTTED_RULE_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
} as const;

const WARMUP_FAQS = [
  {
    q: "Why does a new domain need warmup?",
    a: "Sending a lot of mail right away looks risky to mail providers, so your mail may land in spam or be rejected. Warmup builds volume gradually so providers can learn your sending pattern.",
  },
  {
    q: "How long does warmup take?",
    a: "Our standard ramp runs over about 28 days, from a gentle foundation up to full volume. Your exact pace depends on your starting point and how much mail you plan to send.",
  },
  {
    q: "How much does warmup cost?",
    a: "One credit per domain mailbox, at $1 per credit. There is no fixed plan, credits never expire, and you only pay for the mailboxes you warm up.",
  },
  {
    q: "Does warmup guarantee inbox placement?",
    a: "No. Warmup helps you build a steady sending history and reputation, but no warmup can promise that every email reaches the inbox.",
  },
  {
    q: "What happens when warmup finishes?",
    a: "You can move up to your full sending volume. Keep the pace steady, validate your list before big sends, and avoid sudden spikes, which can trigger spam filtering again.",
  },
  {
    q: "Can I warm up more than one mailbox?",
    a: "Yes. Each domain mailbox uses one credit, and you can set the pace for each one as it ramps up.",
  },
] as const;
*/

export default function WarmupPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* DISABLED: Domain Warmup page sections — commented out while warmup is off.
        <WarmupCuboidHero />
        */}

        {/* Bento band full-bleed (gradient edge to edge); its own 1660px
            border-x wrapper aligns the content with the frame below */}
        {/* <WarmupBentoSection /> */}

        {/* Work process timeline band (elDinero-reference shape) */}
        {/* <WarmupProcessSection /> */}

        {/* Centred spotlight stats band (Krea-reference shape) */}
        {/* <WarmupSpotlightSection /> */}

        {/* Framed column below the 3D hero, like the home page under-hero area */}
        <div className="relative bg-white dark:bg-[#05070D]">
          <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
            {/* FAQ — same design as the home page FAQ */}
            <div className="relative">
              {/* <FaqSection faqs={WARMUP_FAQS} /> */}
              {/* <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px"
                style={DOTTED_RULE_STYLE}
              /> */}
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
