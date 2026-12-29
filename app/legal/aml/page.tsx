import type { Metadata } from "next";
import { LegalPage, type LegalPageData } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Anti-Money Laundering Policy — reru.io",
  description:
    "Anti-money laundering policy for reru, a site operated by NUREN CLOUD PVT LTD.",
};

const DATA: LegalPageData = {
  eyebrow: "Legal",
  title: "Anti-Money Laundering Policy",
  intro:
    "reru is a website and service operated by NUREN CLOUD PVT LTD (“NUREN,” “we,” or “us”), the parent company of reru. reru is a subsidiary of NUREN CLOUD PVT LTD. We are committed to keeping reru and its payments from being used for money laundering, fraud, terrorist financing, or other crime.",
  updated: "18 December 2026",
  sections: [
    {
      heading: "Scope and lawful payments",
      paragraphs: [
        "This policy applies to reru and all payment methods offered on the site. Payments must come from a lawful source and use a method you are authorized to use. We do not support illegal cryptocurrency activity or any payment used to conceal proceeds of crime or fund illegal activity.",
      ],
    },
    {
      heading: "Checks and suspicious activity",
      paragraphs: [
        "NUREN may use risk-based checks to review payments and account activity. Warning signs can include payments from unrelated third parties, unusual split payments, false or incomplete details, or activity with no clear business purpose. Our payment processor may hold or freeze a payment and request identity or business documents (KYC). We may decline a payment or restrict access while a review is underway.",
      ],
    },
    {
      heading: "Card security and payment errors",
      paragraphs: [
        "3-D Secure authentication is enabled by default for card payments where the payment processor and card issuer support it. Your bank or card issuer determines whether you need to complete an extra authentication step. If a card payment fails, contact customer service at hello@reru.io and include the exact error message so we can help.",
      ],
    },
    {
      heading: "Our response and contact",
      paragraphs: [
        "We may reject payments, suspend or close accounts involved in prohibited activity, retain transaction records as required by law, and cooperate with lawful requests from authorities. For payment or policy questions, contact hello@reru.io.",
      ],
    },
  ],
};

export default function AmlPage() {
  return <LegalPage data={DATA} />;
}
