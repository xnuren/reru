import type { IconKey } from "./icons";

export const PROVIDERS = ["Gmail", "Outlook", "Yahoo", "Proton", "AOL", "Zoho", "Web.de", "GMX"] as const;

export const HERO_STATS = [
  { value: 8, suffix: "", label: "Inbox providers tested" },
  { value: 10, suffix: "", label: "Point deliverability score" },
  { value: 1, suffix: "", label: "Email needed" },
  { value: 60, suffix: " min", label: "Private address validity" },
] as const;

export const STEPS: readonly { icon: IconKey; title: string; body: string }[] = [
  { icon: "copy", title: "Get a test address", body: "Copy the private address from the checker. It is generated for your test alone, stays active for one hour, and is ready for one email." },
  { icon: "send", title: "Send your email", body: "Send from the same tool and settings you plan to use for the campaign — same sender, same template, same links. The report scores the message as it actually leaves your system." },
  { icon: "shield", title: "We inspect the delivery", body: "We check authentication, content, links, and sending reputation on the delivered email — not just the DNS behind it." },
  { icon: "list", title: "Fix what matters", body: "You get a score out of 10 and the issues behind it, in priority order. Fix, re-send, re-test — most first fixes take minutes." },
];

export const REPORT_CARDS = [
  { theme: "black", title: "Authentication", body: "Whether SPF, DKIM, and DMARC pass on the delivered email — and whether receiving servers can confirm the message really came from you.", items: ["SPF pass on the received message", "DKIM signature valid", "DMARC policy and alignment"] },
  { theme: "tint", title: "Content and formatting", body: "Risky wording, broken formatting, and links that spam filters may flag — checked on the email exactly as it arrived.", items: ["Spam-trigger wording", "Links and redirects flagged", "HTML validity and formatting"] },
  { theme: "grey", title: "Sending reputation", body: "How old the sending domain is, whether its MX records are set up, and the signals mailbox providers weigh before they trust new mail.", items: ["Domain age and MX setup", "Reverse DNS on the sender", "Blocklist signals"] },
] as const;

export const CHECKS: readonly { icon: IconKey; title: string; body: string }[] = [
  { icon: "shield", title: "SPF, DKIM, DMARC", body: "Pass, fail, or missing — evaluated on the delivered message, with alignment between the From domain and the authenticated identity." },
  { icon: "mail", title: "Headers and routing", body: "Reverse DNS for the sending IP, MX records for the domain, and the authentication results stamped into the received headers." },
  { icon: "file", title: "Wording and subject", body: "Spam-trigger phrases, excessive urgency, and sales language that filters score against — in the subject line and the body." },
  { icon: "link", title: "Links", body: "Every link followed: broken targets, redirects, URL shorteners, and domains that appear on blocklists are flagged one by one." },
  { icon: "image", title: "Images and layout", body: "Image-to-text ratio, missing alt text, message weight, and image-only mail with no readable text for filters to trust." },
  { icon: "paperclip", title: "Attachments", body: "Attachment type and size — the executable and script formats filters treat as hostile on sight, and anything oversized." },
  { icon: "list", title: "HTML and formatting", body: "Broken or malformed HTML, hidden text, text-to-HTML balance, and formatting errors that make legitimate mail look manipulated." },
  { icon: "globe", title: "Reputation signals", body: "Domain age, sending history signals, and IP and domain blocklist status — caught before they quietly sink a campaign." },
];

export const SCORE_BANDS = [
  { range: "8–10", label: "Well set up", body: "Authentication passes and nothing material is flagged. Send — and keep testing changes before big sends." },
  { range: "5–7", label: "Fix warnings first", body: "Sendable, but the report lists issues worth fixing. Work them in order, then re-test the same message." },
  { range: "0–4", label: "High spam risk", body: "Something structural is wrong — usually authentication, a flagged link, or reputation. Do not send production mail yet." },
] as const;

export const PLACEMENTS = [
  { label: "Inbox", body: "Delivered to the primary inbox. This is the outcome every test is trying to protect." },
  { label: "Tabs", body: "Delivered, but filed under a secondary tab — Promotions and Updates at Gmail are the common examples. Visible, but opened less." },
  { label: "Spam", body: "Filtered into the spam folder before the recipient ever sees it. Reach is effectively zero until the cause is fixed." },
  { label: "Missing", body: "Not delivered at all — rejected or dropped by the receiving side. Usually a reputation or authentication hard stop." },
] as const;

export const CAUSES: readonly { title: string; body: string }[] = [
  { title: "Failed authentication", body: "SPF, DKIM, or DMARC failing on the delivered message tells receivers the mail cannot prove who sent it." },
  { title: "Blocklisted IP or domain", body: "A listing on a public blocklist is a standing instruction to filter first and ask questions later." },
  { title: "Flagged links and content", body: "Links to flagged domains, redirect chains, shorteners, and spam-trigger wording all raise the score against you." },
  { title: "Image-heavy, text-light mail", body: "One big image and a button gives filters almost no text to trust — and nothing to prove the mail is legitimate." },
  { title: "Sudden volume, cold domain", body: "A new or quiet domain that bursts out of nowhere looks exactly like a compromised sender. Ramp up gradually." },
  { title: "An unengaged list", body: "Mail nobody opens — and worse, mail people report as spam — trains providers to skip your placement entirely." },
];

export const COMPARE_ROWS: readonly { feature: string; reru: string; glockapps: string; mailtester: string; hunter: string }[] = [
  { feature: "Free test, no account", reru: "Included", glockapps: "Free checker · 2 credits", mailtester: "Free · 3 tests / day", hunter: "Free · anonymous" },
  { feature: "Private one-time test address", reru: "Valid 1 hour", glockapps: "Seed-list sends", mailtester: "New address per visit", hunter: "Valid 1 hour" },
  { feature: "Inbox placement by provider", reru: "8 providers", glockapps: "Dozens of seeds · paid", mailtester: "—", hunter: "Delivered-email report" },
  { feature: "Spam score out of 10", reru: "Included", glockapps: "Per-filter scores", mailtester: "Included", hunter: "Included" },
  { feature: "Multiple spam filters", reru: "Delivered-message inspection", glockapps: "5 filters · paid", mailtester: "SpamAssassin", hunter: "Delivered content + auth" },
  { feature: "SPF, DKIM, DMARC checks", reru: "Included", glockapps: "Included", mailtester: "Included", hunter: "Included" },
  { feature: "Reverse DNS, MX, domain age", reru: "Included", glockapps: "Included", mailtester: "Included", hunter: "Included" },
  { feature: "Blocklist check", reru: "Reputation signals", glockapps: "50+ IP blocklists", mailtester: "Major DNSBLs", hunter: "—" },
  { feature: "Content analysis", reru: "Included", glockapps: "Included", mailtester: "Included", hunter: "Included" },
  { feature: "Broken-link detection", reru: "Included", glockapps: "Link checker", mailtester: "Included", hunter: "Flagged links" },
  { feature: "HTML / text ratio, alt text", reru: "Included", glockapps: "Included", mailtester: "Included", hunter: "Formatting checks" },
  { feature: "Shareable report link", reru: "On-page report", glockapps: "Public link", mailtester: "Result URL · 7 days", hunter: "On-page report" },
  { feature: "API or embed", reru: "Validator API · credits", glockapps: "Paid plans", mailtester: "Paid · JSON API / iframe", hunter: "Platform API" },
  { feature: "Ongoing monitoring", reru: "Warmup + validation", glockapps: "DMARC · uptime · IP · paid", mailtester: "—", hunter: "Separate data tools" },
  { feature: "Starting price", reru: "$0 to test", glockapps: "$59/mo or credits from $16.99", mailtester: "$10/mo or $5 / 10 tests", hunter: "$0 to test" },
];

export const WHO: readonly { title: string; body: string }[] = [
  { title: "Cold outreach", body: "Test the exact sequence mail before it touches a prospect list. A landed-in-spam first touch burns the domain, not just the campaign." },
  { title: "Newsletters and campaigns", body: "Every new template, subject pattern, or link domain changes the verdict. Re-test the send, not last quarter’s send." },
  { title: "Transactional mail", body: "Receipts, resets, and alerts have to land in the inbox. Authentication failures here break trust at the worst moment — the moment money moved." },
  { title: "Agencies and platforms", body: "Run the same delivered-message check per client domain and template, with a report you can hand over instead of an opinion." },
];

export const PRIVACY: readonly string[] = [
  "Private address — generated for your test alone, valid for one hour, ready for one email",
  "Send only content you can share — the message is analyzed to produce your report",
  "Test the real thing — same tool, same settings, same template as the campaign",
  "A score is a setup signal, not a placement guarantee — reputation and engagement still decide",
];
