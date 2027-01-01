import type { Metadata } from "next";
import { LegalPage, type LegalPageData } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy — reru.io",
  description:
    "When reru credits can — and cannot — be refunded: unused credits, used credits, billing errors, and how to request a refund.",
};

const DATA: LegalPageData = {
  eyebrow: "Legal",
  title: "Refund Policy",
  intro:
    "reru is a website and service operated by NUREN CLOUD PVT LTD (“NUREN,” “we,” or “us”), the parent company of reru. reru is a subsidiary of NUREN CLOUD PVT LTD. At reru, we provide digital services and API-based products on a pay-as-you-go basis. Please read this refund policy before purchasing credits or using our services.",
  updated: "1 January 2027",
  sections: [
    {
      heading: "Credits and how they are used",
      paragraphs: [
        "Credits are prepaid, cost $1 each, and never expire. There is no fixed plan or subscription — you only pay for the checks and tests you run.",
        "Credits can be used to access eligible services, including:",
      ],
      bullets: [
        "Email validation — 1 credit per 1,000 emails, including API checks, which use your validation credits with no separate API fee.",
        "Domain warmup — 1 credit per domain mailbox warmed up.",
        "Spam checker — 1 credit per placement test.",
      ],
    },
    {
      heading: "Unused credits may be refunded; used credits are not",
      paragraphs: [
        "A refund is possible only for credits that have not been used. If the credits from a purchase are still unused, we may refund that purchase after reviewing your request, subject to this policy and applicable law.",
        "Credits that have been used are not refundable. Once credits are consumed through an API request or any platform usage — a validation run, a placement test, or a mailbox being warmed up — they cannot be refunded, exchanged, or credited back.",
        "If only part of a purchase has been used, any refund is limited to the unused portion. The used portion is not refundable.",
      ],
    },
    {
      heading: "When a refund may be considered",
      paragraphs: ["We may consider a refund in the following circumstances:"],
      bullets: [
        "The purchased credits have not been used.",
        "A payment was duplicated or made accidentally.",
        "A transaction was unauthorized.",
        "A technical issue prevented purchased credits from being delivered or credited to your account.",
        "You were charged incorrectly because of a billing or payment processing error.",
      ],
    },
    {
      heading: "When a refund is not available",
      bullets: [
        "Credits already used, in whole or in part, through API requests or platform usage.",
        "Change-of-mind requests after credits have been used.",
        "Credits provided free — for example, trial or free-test credits — which have no cash value and cannot be refunded or exchanged for money.",
        "Unused credits are not automatically refunded without a request and review under this policy, unless applicable law requires otherwise.",
      ],
    },
    {
      heading: "Service issues and replacement credits",
      paragraphs: [
        "reru is pay-as-you-go, so there is no subscription to cancel and no recurring subscription fee to refund.",
        "If a paid service becomes unavailable, or is charged for but does not run, because of an issue on our end, we may — after reviewing the circumstances — provide replacement credits or an appropriate refund for the unused or undelivered credits.",
      ],
    },
    {
      heading: "How to request a refund",
      paragraphs: [
        "To request a refund, contact us at support@reru.io with the following:",
        "We aim to review refund requests within 5–7 business days, and we may ask for additional details to verify the purchase before deciding.",
      ],
      bullets: [
        "Your registered email address — the email address on the account that bought the credits.",
        "Your transaction ID or payment receipt, and the date and amount of the purchase.",
        "A brief explanation of the issue, including whether any of the purchased credits have been used.",
      ],
    },
    {
      heading: "Processing",
      bullets: [
        "Approved refunds will generally be returned to the original payment method. Processing times depend on the payment provider and your financial institution.",
        "When unused credits are refunded, those credits are removed from your balance. If replacement credits are issued instead of a refund, no cash refund is made for that portion.",
      ],
    },
    {
      heading: "Contact us",
      paragraphs: [
        "For refund-related questions or assistance, contact support@reru.io or visit https://reru.io.",
        "Reru reserves the right to review refund requests individually, subject to applicable consumer protection laws. Nothing in this policy limits rights you have under applicable law.",
      ],
    },
  ],
};

export default function RefundPolicyPage() {
  return <LegalPage data={DATA} />;
}
