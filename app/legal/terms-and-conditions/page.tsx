import type { Metadata } from "next";
import { LegalPage, type LegalPageData } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions — reru.io",
  description:
    "The terms governing your use of reru's email validation, spam checking, and warmup tools — and the API and credits behind them.",
};

const DATA: LegalPageData = {
  eyebrow: "Legal",
  title: "Terms & Conditions",
  intro:
    "These terms govern your use of reru, a website and service operated by NUREN CLOUD PVT LTD (“NUREN,” “we,” or “us”), the parent company of reru. reru is a subsidiary of NUREN CLOUD PVT LTD, including our email validation, spam checking, warmup tools, API, and credits. By using reru, you agree to these terms.",
  updated: "18 December 2026",
  sections: [
    {
      heading: "The service",
      paragraphs: [
        "reru provides email validation, placement and spam testing, domain warmup, and related APIs and dashboards. Features, limits, and results vary by plan and credit balance, and are described on the product and pricing pages.",
      ],
    },
    {
      heading: "Accounts",
      bullets: [
        "Provide accurate account information and keep your credentials confidential.",
        "You are responsible for activity under your account, including API keys you create.",
        "Tell us promptly about unauthorized use of your account.",
      ],
    },
    {
      heading: "Acceptable use",
      bullets: [
        "Do not use reru for unlawful purposes, including spam abuse or sending illegal content.",
        "Do not misrepresent who you are, probe or disrupt our infrastructure, or scrape the service outside the published API.",
        "Comply with the laws that apply to your sending, including anti-spam and privacy laws.",
      ],
    },
    {
      heading: "Credits, fees, and billing",
      paragraphs: [
        "Some features are free and others are prepaid with credits. Pricing is shown before you buy, and credit use is charged as described on the pricing page. Refunds are governed by our Refund Policy: unused credits may be refundable, and used credits are not refundable, except where the law requires otherwise. We may change pricing for future purchases with notice on the pricing page.",
      ],
    },
    {
      heading: "Availability and changes",
      paragraphs: [
        "We work to keep reru available and accurate, but the service is provided on a best-effort basis and results can change as providers, filters, and public lists change. We may modify, suspend, or discontinue features, and we will give reasonable notice where a change materially affects paid users.",
      ],
    },
    {
      heading: "Liability",
      paragraphs: [
        "To the extent permitted by law, reru is provided “as is” without warranties of any kind, and we are not liable for indirect or consequential losses arising from use of the service. Nothing in these terms limits liability where the law does not allow it to be limited.",
      ],
    },
    {
      heading: "Termination and contact",
      paragraphs: [
        "You may stop using reru and delete your account at any time. We may suspend or terminate access where these terms are breached or use endangers the service or others. Questions about these terms: hello@reru.io.",
      ],
    },
  ],
};

export default function TermsAndConditionsPage() {
  return <LegalPage data={DATA} />;
}
