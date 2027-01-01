import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import { WarmupFeatureSection } from "@/components/landing/warmup-feature-section";
import { VerifyActionSection } from "@/components/landing/verify-action-section";
import { SpamCheckSection } from "@/components/landing/spam-check-section";
import { EmailVerifierSection } from "@/components/landing/email-verifier-section";
import { FaqSection } from "@/components/landing/faq-section";
import { StartTrialSection } from "@/components/landing/start-trial-section";
import { ValidateOfferHeading } from "@/components/landing/validate-offer-heading";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import Footer01 from "@/components/ui/footer-01";

// TEMPORARY SWITCH (reversible): "/" currently serves the validator page
// (app/products/validator/page.tsx). The original home page is kept below
// as the unexported HomeDisabled component. To bring the home page back:
// delete the ValidatorPage import + the two re-exports at the bottom of
// this file, and change `function HomeDisabled` back to
// `export default function Home`.
import ValidatorPage from "./products/validator/page";

export { metadata } from "./products/validator/page";

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for re-enable
function HomeDisabled() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        {/* Framed column below the hero: hairline borders left/right,
            backgrounds contained to the column. The full-width layer behind
            is solid white so outside the borders is solid, not the
            transparent rod artwork showing through. */}
        <div className="relative bg-white dark:bg-[#05070D]">
          <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
            <WarmupFeatureSection />
            <VerifyActionSection />
            <SpamCheckSection />
            <EmailVerifierSection />
            <FaqSection />
            <StartTrialSection />
            <ValidateOfferHeading />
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

// TEMPORARY: root "/" serves the validator page (see note at top).
export default ValidatorPage;
