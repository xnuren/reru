import type { Metadata } from "next";
import { LegalPage, type LegalPageData } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy — reru.io",
  description:
    "How NUREN CLOUD PVT LTD handles information when you use reru’s email tools.",
};

const DATA: LegalPageData = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  intro:
    "reru is a website and service operated by NUREN CLOUD PVT LTD (“NUREN,” “we,” or “us”), the parent company of reru. reru is a subsidiary of NUREN CLOUD PVT LTD. This policy explains what information is used to provide and protect our email tools.",
  updated: "18 December 2026",
  sections: [
    {
      heading: "Information we collect",
      bullets: [
        "Account information — your email address, name, and billing details when you sign up or buy credits.",
        "Validation inputs — the email addresses and lists you submit for checking, and the messages you send to test addresses.",
        "Usage data — IP address, browser and device information, timestamps, and feature usage needed to run and secure the service.",
        "Payment details and email addresses submitted for checks — handled and stored by third-party service providers, not on reru’s own systems.",
      ],
    },
    {
      heading: "How we use information",
      paragraphs: [
        "We use this information to provide validation, spam checking and warmup, return results, manage accounts and payments, provide support, prevent abuse and fraud, and meet legal obligations. We do not sell personal information.",
      ],
    },
    {
      heading: "Sharing with processors",
      paragraphs: [
        "Third-party providers handle submitted email addresses and payment details to provide their services. Providers may retain information under their own privacy notices and legal obligations. We may also disclose information where required by law or to protect our rights, safety, and users.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "We use essential cookies to keep you signed in and the site working, and — only if you accept them in the cookie banner — a small set of analytics cookies to understand which features are used. For the free email-check trial, we also set a first-party security cookie (reru_session) to prevent abuse of the trial; it lasts 30 days and is used only for fraud and abuse prevention. When you first visit, the cookie banner asks for your choice; your decision is stored for 12 months so we do not ask again on every visit, and you can change it anytime via “Cookie Settings” in the footer. You can also block or clear cookies in your browser settings; essential features may stop working if you do.",
      ],
    },
    {
      heading: "Retention",
      paragraphs: [
        "Email inputs, test messages, and result data are automatically deleted within 10 days after a check unless you ask us to keep them longer. Abuse-prevention logs tied to the trial (IP address, a short hash of your browser user-agent, and language — never the email address itself) are kept for 90 days. When you delete your account, we delete associated account data from systems we control and request deletion from relevant providers where available. Providers may retain records where required for legal, security, or dispute reasons.",
      ],
    },
    {
      heading: "Your choices and rights",
      bullets: [
        "Access or export the personal information we hold about you.",
        "Ask us to correct inaccurate information or delete your account and data.",
        "Opt out of marketing email at any time — service and billing messages still apply.",
      ],
    },
    {
      heading: "Security and contact",
      paragraphs: [
        "We encrypt data in transit and at rest and limit access to what is needed to operate the service. GDPR may apply in some circumstances; regardless, NUREN aims to follow its core principles. Questions about this policy or your data: hello@reru.io.",
      ],
    },
  ],
};

export default function PrivacyPolicyPage() {
  return <LegalPage data={DATA} />;
}
