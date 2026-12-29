import type { Metadata } from "next";
import { LegalPage, type LegalPageData } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Data Protection — reru.io",
  description:
    "How NUREN CLOUD PVT LTD, operator of reru, handles and protects personal data.",
};

const DATA: LegalPageData = {
  eyebrow: "Legal",
  title: "Data Protection",
  intro:
    "reru is a website and service operated by NUREN CLOUD PVT LTD (“NUREN,” “we,” or “us”), the parent company of reru. reru is a subsidiary of NUREN CLOUD PVT LTD. This notice explains how we handle information when you use reru.",
  updated: "18 December 2026",
  sections: [
    {
      heading: "Information and service providers",
      paragraphs: [
        "When you use reru, you may provide account and contact details, email addresses or messages for checking, and information needed to operate and secure the service.",
        "Email addresses submitted for checks and payment details are handled and stored by third-party service providers, not on reru’s own systems. These providers process information to deliver their services and may retain it under their own privacy notices, settings, and legal obligations.",
      ],
    },
    {
      heading: "How we use information",
      paragraphs: [
        "NUREN and its service providers use information to provide reru’s email validation, spam checking, and warmup features; return results; manage accounts and payments; answer support requests; protect the service from fraud and abuse; and meet legal obligations.",
      ],
    },
    {
      heading: "Security and retention",
      paragraphs: [
        "We encrypt data in transit and at rest. Email inputs, test messages, and result data are automatically deleted within 10 days after a check unless you ask us to keep them longer. If you delete your account, we delete associated account data from systems we control and request deletion from relevant providers where available. Providers may retain information where their legal, security, or dispute obligations require it.",
      ],
    },
    {
      heading: "Privacy rights and GDPR",
      paragraphs: [
        "You can ask us to access, correct, or delete personal information we control by contacting hello@reru.io. We respond as required by applicable law.",
        "We do not represent that GDPR applies to every use of reru. Its application depends on factors such as where an organisation is established and whether it offers services to or monitors people in the EU. Regardless, NUREN aims to follow GDPR’s core principles, including transparency, data minimisation, security, and limited retention.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "For questions about this notice or your data, contact hello@reru.io.",
      ],
    },
  ],
};

export default function DataProtectionPage() {
  return <LegalPage data={DATA} />;
}
