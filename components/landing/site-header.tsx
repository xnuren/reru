"use client";
import type { SVGProps } from "react";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  CalendarClock,
  Command,
  FileText,
  Gauge,
  Globe,
  GraduationCap,
  History,
  Lock,
  Mail,
  Map,
  Menu,
  MessagesSquare,
  Newspaper,
  Radar,
  Rss,
  ShieldCheck,
  Terminal,
  Webhook,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
export type NavIcon = (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
const DEEP = "#1d46a8";
/** Lines only, no fills. `back` is the dark tone, `front` is the bright tone. */
function icon(back: string, front: string): NavIcon {
  return function Icon(props) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.15}
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden
        {...props}
      >
        <path d={back} stroke={DEEP} />
        <path d={front} stroke="currentColor" />
      </svg>
    );
  };
}
interface PanelItem {
  Icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

interface PanelColumn {
  heading: string;
  items: PanelItem[];
}

interface NavPanel {
  columns: PanelColumn[];
  featured: { title: string; text: string; cta: string; href: string };
  motif: ReactNode;
}

/** A cropped 3D halftone sphere. Only its left half is visible at the menu edge. */
function DottedSphereMotif({ variant = "products" }: { variant?: "products" | "resources" | "developers" | "company" }) {
  const rows = 19;
  const columns = 37;
  const radius = 142;
  const centerX = 300;
  const centerY = 150;

  const dots: Array<{ key: string; x: number; y: number; r: number; opacity: number }> = [];

  for (let row = 0; row < rows; row += 1) {
    const latitude = -Math.PI / 2 + (Math.PI * row) / (rows - 1);

    for (let column = 0; column < columns; column += 1) {
      const longitude = -Math.PI / 2 + (Math.PI * column) / (columns - 1);
      const depth = Math.cos(latitude) * Math.cos(longitude);
      const x = centerX + radius * Math.cos(latitude) * Math.sin(longitude);
      const y = centerY - radius * Math.sin(latitude);
      const light = Math.max(
        0,
        Math.min(1, depth * 0.72 + (1 - Math.abs(x - centerX) / radius) * 0.28),
      );
      const dotRadius = 0.75 + depth * 0.9;

      if (dotRadius > 0.75) {
        dots.push({
          key: `${row}-${column}`,
          x,
          y,
          r: dotRadius,
          opacity: 0.12 + light * 0.72,
        });
      }
    }
  }

  const rotation = variant === "resources" ? "rotate(-9 300 150)" : variant === "developers" ? "rotate(7 300 150)" : variant === "company" ? "rotate(14 300 150)" : undefined;

  return (
    <svg
      viewBox="0 0 360 300"
      className="pointer-events-none absolute right-[-60px] top-1/2 z-0 h-[300px] w-[360px] -translate-y-1/2"
      fill="none"
      aria-hidden="true"
    >
      <g transform={rotation}>
        {dots.map((dot) => (
          <circle
            key={dot.key}
            cx={dot.x}
            cy={dot.y}
            r={dot.r}
            fill="#1470FF"
            opacity={dot.opacity}
          />
        ))}
        <circle cx={centerX} cy={centerY} r={radius + 1} stroke="#0052FF" strokeOpacity="0.10" strokeWidth="0.7" />
      </g>
    </svg>
  );
}

const NAV_ITEMS = [
  { label: "Products", href: "#product" },
  { label: "Developers", href: "#verify" },
  { label: "Resources", href: "#faq" },
  { label: "Company", href: "#faq" },
  { label: "Pricing", href: "/pricing" },
] as const;
export const ValidatorIcon = icon("M3 5h15v12H3z", "M3 5l7.5 6L18 5M13 18l2.500 2.500 6-6");
export const SpamIcon = icon("M5 3h14v9c0 4-3 7-7 9-4-2-7-5-7-9z", "M13 6l-4.500 7H12l-1 5 4.500-7H12z");

/* Warmup */
export const WarmupIcon = icon("M3 21v-5h4v5zM10 21v-9h4v9z", "M17 21V8h4v13zM3 10l7-6 2.500 2.500L18 2M14 2h4v4");
export const PrewarmedIcon = icon("M3 12h5l1.500 3h5l1.500-3h5v9H3z", "M12 2c1 3 4 3.500 4 6.500a4 4 0 0 1-8 0C8 7 9 6 10 5.500c0 1.500.5 2 1.200 2.300C11 6 11 4 12 2z");

/* Measure */
export const PlacementIcon = icon("M3 13h5l1.500 3h5l1.500-3h5v8H3z", "M12 12L8 7.500V3h8v4.500zM11 6.500h2");
export const ReputationIcon = icon("M3 3h18v18H3z", "M3 13h4l2-5 4 10 2.500-7 1.500 2h4");

/* Build */
export const ApiIcon = icon("M3 4h18v16H3z", "M8.500 9l-3 3 3 3M15.500 9l3 3-3 3M13.500 8l-3 8");
export const McpIcon = icon("M5 8h14v12H5z", "M12 8V4M10.500 3h3v1.500h-3zM9 12v2M15 12v2M9.500 17h5M2 12v4M22 12v4");
export const CliIcon = icon("M3 4h18v16H3z", "M7 9l3.500 3L7 15M12.500 15.500H17M3 7h18");

/* Integrate */
export const WebhookIcon = icon("M3 15h6v6H3zM15 15h6v6h-6zM9 3h6v6H9z", "M12 6l-6 12h12");
export const CronIcon = icon("M3 5h16v14H3z", "M3 9h16M7 3v4M15 3v4M17 13a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zM17 15.500v2.300h2");

/* Docs and learning */
export const ReferenceIcon = icon("M5 3h14v18H5z", "M9 3v18M13 9l-1.500 2.500L13 14M16 9l1.500 2.500L16 14");
export const StatusIcon = icon("M3 3h18v7H3zM3 14h18v7H3z", "M6 6.500h2M6 17.500h2M14 6.500h4M14 17.500h4");
export const DocsIcon = icon("M2 5h8l2 2 2-2h8v14h-8l-2 2-2-2H2z", "M12 7v14M5 9h4M5 12h4M15 9h4M15 12h4");
export const GuidesIcon = icon("M6 11v6l6 3 6-3v-6l-6 3z", "M2 9l10-5 10 5-10 5zM22 9v7");
export const BlogIcon = icon("M3 4h15v16H3z", "M6 8h9M6 12h4M6 15.500h4M13 12h2v4h-2zM18 8h3v12h-3");

/* Support */
export const ChatIcon = icon("M10 9h11v9h-2v3l-3-3h-6z", "M3 4h12v9H9l-4 4v-4H3zM6.500 8.500h.01M9 8.500h.01M11.500 8.500h.01");
export const MailIcon = icon("M3 6h18v13H3z", "M3 6l9 7.500L21 6");
export const ContactIcon = icon("M4 3h16v18H4z", "M12 7a2.800 2.800 0 1 0 0 5.600A2.800 2.800 0 0 0 12 7zM7.500 18c0-4 9-4 9 0");

/* Updates */
export const ChangelogIcon = icon("M10 4h11v4H10zM10 16h11v4H10z", "M5 3v18M3.500 6h3M3.500 12h3M3.500 18h3M10 12h9");
export const RoadmapIcon = icon("M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z", "M9 3v15M15 6v15");
export const ReleasesIcon = icon("M4 7l8 4v10l-8-4z", "M12 3l8 4-8 4-8-4zM20 7v10l-8 4M8 5l8 4v4");

/* Company */
export const AboutIcon = icon("M5 3h9v18H5zM14 10h5v11h-5z", "M8 7h3M8 11h3M8 15h3M3 21h18");
export const CareersIcon = icon("M3 8h18v12H3z", "M9 8V4h6v4M3 13h18M10.500 12h3v2.500h-3z");
export const SecurityIcon = icon("M5 3h14v9c0 4-3 7-7 9-4-2-7-5-7-9z", "M8.500 11.500l2.500 2.500 4.500-5");
export const PrivacyIcon = icon("M5 10h14v11H5z", "M8 10V7a4 4 0 0 1 8 0v3M12 14v3");
export const TermsIcon = icon("M5 3h9l5 5v13H5z", "M14 3v5h5M8.500 12h7M8.500 15.500h7");
export const CommunityIcon = icon("M15.500 7h5v5h-5zM14.500 20v-5h7v5z", "M4 5h6.500v6.500H4zM2.500 20v-5.500h9.500V20");
const NAV_PANELS: Record<string, NavPanel> = {
  Products: {
    motif: <DottedSphereMotif variant="products" />,
    columns: [
      {
        heading: "Validate",
        items: [
          { Icon: ShieldCheck, title: "Email Validator", description: "Syntax, MX, disposable & catch-all checks", href: "#verify" },
          { Icon: Zap, title: "Spam Checker", description: "Free placement & spam-score test", href: "#spam-check" },
        ],
      },
      {
        heading: "Warmup",
        items: [
          { Icon: Gauge, title: "Domain Warmup", description: "Ramp domains to trusted senders", href: "#warmup" },
          { Icon: History, title: "Pre-warmed Inboxes", description: "Inboxes with history, ready to send", href: "#verify" },
        ],
      },
      {
        heading: "Measure",
        items: [
          { Icon: Radar, title: "Inbox Placement", description: "See where mail lands, in real time", href: "#verify" },
          { Icon: Globe, title: "Reputation Monitoring", description: "Track sender health day by day", href: "#warmup" },
        ],
      },
    ],
    featured: {
      title: "Start with $1",
      text: "Run your first check run — no subscription required.",
      cta: "See pricing",
      href: "#pricing",
    },
  },
  Developers: {
    motif: <DottedSphereMotif variant="developers" />,
    columns: [
      {
        heading: "Build",
        items: [
          { Icon: Terminal, title: "REST API", description: "Check any address from your code", href: "#verify" },
          { Icon: Bot, title: "MCP Server", description: "Validate from AI assistants", href: "#verify" },
          { Icon: Command, title: "CLI", description: "Run checks from your terminal", href: "#verify" },
        ],
      },
      {
        heading: "Integrate",
        items: [
          { Icon: Webhook, title: "Webhooks", description: "Get results as lists change", href: "#faq" },
          { Icon: CalendarClock, title: "Scheduled Cron Tests", description: "Re-validate lists on a schedule", href: "#faq" },
        ],
      },
      {
        heading: "Resources",
        items: [
          { Icon: BookOpen, title: "API Reference", description: "Endpoints, limits and errors", href: "#faq" },
          { Icon: Activity, title: "Status", description: "All systems operational", href: "#faq" },
        ],
      },
    ],
    featured: {
      title: "Keys in seconds",
      text: "Provision an API key and make your first call in minutes.",
      cta: "See pricing",
      href: "#pricing",
    },
  },
  Resources: {
    motif: <DottedSphereMotif variant="resources" />,
    columns: [
      {
        heading: "Learn",
        items: [
          { Icon: BookOpen, title: "Documentation", description: "Guides and tutorials", href: "#faq" },
          { Icon: GraduationCap, title: "Guides", description: "Deliverability playbooks", href: "#faq" },
          { Icon: Newspaper, title: "Blog", description: "News and engineering posts", href: "#faq" },
        ],
      },
      {
        heading: "Support",
        items: [
          { Icon: Activity, title: "Status", description: "All systems operational", href: "#faq" },
          { Icon: MessagesSquare, title: "Chat with us", description: "Answers within a day", href: "#faq" },
          { Icon: Mail, title: "Email us", description: "hello@reru.io", href: "mailto:hello@reru.io" },
        ],
      },
      {
        heading: "Updates",
        items: [
          { Icon: History, title: "Changelog", description: "What shipped recently", href: "#faq" },
          { Icon: Map, title: "Roadmap", description: "What we are building", href: "#faq" },
          { Icon: Rss, title: "Releases", description: "Product updates, monthly", href: "#faq" },
        ],
      },
    ],
    featured: {
      title: "New here?",
      text: "Start with the spam checker — no account needed.",
      cta: "Try the spam checker",
      href: "#spam-check",
    },
  },
  Company: {
    motif: <DottedSphereMotif variant="company" />,
    columns: [
      {
        heading: "About",
        items: [
          { Icon: Building2, title: "About reru", description: "Who we are and why", href: "#faq" },
          { Icon: Briefcase, title: "Careers", description: "Open roles, remote-first", href: "#faq" },
          { Icon: Mail, title: "Contact", description: "hello@reru.io", href: "mailto:hello@reru.io" },
        ],
      },
      {
        heading: "Legal",
        items: [
          { Icon: ShieldCheck, title: "Security", description: "How we protect your lists", href: "#faq" },
          { Icon: Lock, title: "Privacy", description: "Data handling and retention", href: "#faq" },
          { Icon: FileText, title: "Terms", description: "Terms of use", href: "#faq" },
        ],
      },
      {
        heading: "Connect",
        items: [
          { Icon: Globe, title: "Community", description: "Senders helping senders", href: "#faq" },
          { Icon: Rss, title: "Blog", description: "Notes and guides", href: "#faq" },
        ],
      },
    ],
    featured: {
      title: "Work with us",
      text: "Building email infrastructure, together.",
      cta: "See open roles",
      href: "#faq",
    },
  },
};

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  // Keep the last panel mounted while the close animation runs, then unmount.
  const [renderedPanel, setRenderedPanel] = useState<string | null>(null);

  // Adopt the newly opened panel during render so content is present
  // for the grow animation; clear it after the close animation finishes.
  if (openPanel && openPanel !== renderedPanel) {
    setRenderedPanel(openPanel);
  }
  useEffect(() => {
    if (openPanel) return undefined;
    const timer = window.setTimeout(() => setRenderedPanel(null), 500);
    return () => window.clearTimeout(timer);
  }, [openPanel]);

  const activePanel = renderedPanel ? NAV_PANELS[renderedPanel] : null;

  return (
    <>
      {menuOpen ? (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="animate-fade-in fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      ) : null}
      <header
        data-site-header
        className="sticky top-0 z-50 w-full border-0 border-b-0 bg-[#0052FF] text-white"
        onMouseLeave={() => setOpenPanel(null)}
      >
        <div className="relative z-50 mx-auto grid h-[2.2rem] w-full max-w-[1660px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 md:px-10">
          <Link
            href="/"
            data-site-logo
            className="shrink-0 font-[family-name:var(--font-heming)] text-sm font-medium tracking-tight text-white"
          >
            reru
          </Link>

          <nav
            className="col-start-2 hidden items-center gap-6 md:flex"
            aria-label="Main"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setOpenPanel(NAV_PANELS[item.label] ? item.label : null)}
                onClick={() => setOpenPanel(null)}
                className={`text-[0.8rem] font-medium transition-colors ${
                  openPanel === item.label
                    ? "text-white underline underline-offset-4"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {item.label} <span aria-hidden="true" className="text-white">+</span>
              </Link>
            ))}
          </nav>

          <div className="col-start-3 flex items-center justify-end gap-1.5">
            <Link
              href="#verify"
              className="group inline-flex h-7 items-center justify-center gap-1.5 bg-white px-3 font-[family-name:var(--font-overused-grotesk)] text-[13px] font-normal tracking-tight text-black"
            >
              Get Started
              <ArrowUpRight
                className="size-3.5 text-[#0052ff] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </Link>
            <button
              type="button"
              className="inline-flex size-8 items-center justify-center text-white/80 transition-colors hover:text-white md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Desktop mega dropdowns: grows from the top, content swipes left on switch */}
        <div
          aria-hidden={!openPanel}
          className={`absolute inset-x-0 top-full hidden transition-[grid-template-rows] duration-500 ease-out md:grid ${
            openPanel ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
          {activePanel ? (
            <div
              key={renderedPanel}
              className="animate-panel-swipe overflow-hidden border-b border-white/10 bg-[#05070D]"
              onMouseEnter={() => setOpenPanel(openPanel)}
            >
              <div className="relative mx-auto grid w-full max-w-[1660px] gap-10 overflow-hidden px-5 py-8 sm:px-8 md:px-10 lg:grid-cols-3">
                {/* Cropped 3D dotted object at the far-right edge */}
                {activePanel.motif}
              {activePanel.columns.map((column) => (
                <div key={column.heading} className="relative z-10">
                  <p className="text-[11px] font-medium tracking-[0.16em] text-white/40 uppercase">
                    {column.heading}
                  </p>
                  <ul className="mt-4 flex flex-col gap-4">
                    {column.items.map((item) => (
                      <li key={item.title}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenPanel(null)}
                          className="group flex items-start gap-3"
                        >
                          <item.Icon
                            className="mt-0.5 size-5 shrink-0 text-[#0052ff] transition-colors group-hover:text-white"
                            strokeWidth={1.5}
                            aria-hidden
                          />
                          <span>
                            <span className="block text-sm font-medium text-white">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-white/50">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              </div>
            </div>
          ) : null}
          </div>
        </div>

        <div
          aria-hidden={!menuOpen}
          className={`relative z-50 grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
            menuOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <nav aria-label="Mobile" className="border-t border-white/15 bg-[#00349e]">
              <div className="mx-auto flex w-full max-w-6xl flex-col px-5 py-2 sm:px-8">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-white/5 py-3 text-sm font-medium text-white/80 transition-colors last:border-b-0 hover:text-white"
                  >
                    {item.label} <span aria-hidden="true" className="text-white">+</span>
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
