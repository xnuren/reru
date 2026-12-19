"use client";
import type { SVGProps } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Archivo_Narrow } from "next/font/google";
const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Check,
  ChevronRight,
  Gauge,
  Lock,
  Menu,
  ShieldCheck,
  Terminal,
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
  status?: {
    heading: string;
    title: string;
    services: readonly { name: string; status: string }[];
    cta: string;
    href: string;
  };
}

const NAV_ITEMS = [
  { label: "Products", href: "/" },
  { label: "Resources", href: "#faq" },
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
    columns: [
      {
        heading: "Validate",
        items: [
          { Icon: ShieldCheck, title: "Email Validator", description: "Syntax, MX, disposable & catch-all checks", href: "/products/validator" },
          { Icon: Zap, title: "Spam Checker", description: "Inbox placement & spam-score tests", href: "/products/checker" },
        ],
      },
      {
        heading: "Warmup",
        items: [
          { Icon: Gauge, title: "Domain Warmup", description: "Build sender reputation gradually", href: "/products/warmup" },
        ],
      },
    ],
    featured: {
      title: "Start with $1",
      text: "Run your first check. No subscription required.",
      cta: "See pricing",
      href: "/pricing",
    },
  },
  Resources: {
    columns: [
      {
        heading: "API",
        items: [
          { Icon: BookOpen, title: "API Docs", description: "Guides and endpoints", href: "/" },
          { Icon: Terminal, title: "MCP", description: "Connect your agent", href: "/products/validator" },
        ],
      },
      {
        heading: "Legal",
        items: [
          { Icon: FileText, title: "Terms & Conditions", description: "Terms of service", href: "/legal/terms-and-conditions" },
          { Icon: Lock, title: "Privacy Policy", description: "How we handle your data", href: "/legal/privacy-policy" },
          { Icon: Lock, title: "AML", description: "Compliance information", href: "/legal/aml" },
          { Icon: ShieldCheck, title: "Data Protection", description: "Security and compliance", href: "/legal/data-protection" },
        ],
      },
    ],
    status: {
      heading: "Status",
      title: "All Systems Operational",
      services: [
        { name: "Validator API", status: "4/4" },
        { name: "Spam Checker API", status: "5/5" },
        { name: "Platform", status: "2/2" },
      ],
      cta: "View Status",
      href: "/",
    },
    featured: {
      title: "New here?",
      text: "Start with the spam checker — no account needed.",
      cta: "Try the spam checker",
      href: "/",
    },
  },
};

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<string | null>(null);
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
        className="sticky top-0 z-50 w-full border-b border-black/10 bg-white text-black dark:border-transparent dark:bg-[#0052FF] dark:text-white"
        onMouseLeave={() => setOpenPanel(null)}
      >
        <div className="relative z-50 mx-auto grid h-[2.2rem] w-full max-w-[1660px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 md:px-10">
          <Link
            href="/"
            data-site-logo
            className="shrink-0 font-[family-name:var(--font-heming)] text-sm font-medium tracking-tight text-black dark:text-white"
          >
            reru
          </Link>

          <nav
            className="col-start-2 hidden items-center gap-6 md:flex"
            aria-label="Main"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => {
                  // Hover only opens on fine pointers; touch taps toggle via click.
                  if (!window.matchMedia("(hover: hover)").matches) return;
                  setOpenPanel(NAV_PANELS[item.label] ? item.label : null);
                }}
                onClick={(event) => {
                  if (
                    NAV_PANELS[item.label] &&
                    window.matchMedia("(hover: none)").matches
                  ) {
                    event.preventDefault();
                    setOpenPanel((current) => (current === item.label ? null : item.label));
                    return;
                  }
                  setOpenPanel(null);
                }}
                className={`text-[0.8rem] font-medium transition-colors ${
                  openPanel === item.label
                    ? "text-black underline underline-offset-4 dark:text-white"
                    : "text-black/60 hover:text-black dark:text-white/70 dark:hover:text-white"
                }`}
              >
                {item.label}{NAV_PANELS[item.label] ? <span aria-hidden="true" className="text-[#0052FF] dark:text-white"> +</span> : null}
              </Link>
            ))}
          </nav>

          <div className="col-start-3 flex items-center justify-end gap-1.5">
            <a
              href="https://auth.reru.io/signup"
              className="group inline-flex h-7 items-center justify-center gap-1.5 bg-[#0052FF] px-3 font-[family-name:var(--font-overused-grotesk)] text-[13px] font-normal tracking-tight text-white transition-colors hover:bg-[#0047db] dark:bg-white dark:text-black dark:hover:bg-white/90"
            >
              Get Started
              <ArrowUpRight
                className="size-3.5 text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#0052FF]"
                aria-hidden
              />
            </a>
            <button
              type="button"
              className="inline-flex size-8 items-center justify-center text-black/70 transition-colors hover:text-black dark:text-white/80 dark:hover:text-white md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => {
                setMobilePanel(null);
                setMenuOpen((open) => !open);
              }}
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
            <div className="bg-[#F4F4F5] dark:bg-[#111113]">
              {activePanel ? (
                <div
                  key={renderedPanel}
                  className="animate-panel-swipe overflow-hidden border-b border-black/10 dark:border-white/10"
                  onMouseEnter={() => setOpenPanel(openPanel)}
                >
              <div className="relative mx-auto grid w-full max-w-[1660px] gap-10 overflow-hidden px-5 py-8 sm:px-8 md:px-10 lg:grid-cols-3">
              {activePanel.columns.map((column) => (
                <div key={column.heading} className="relative z-10">
                  <p
                    className={`${archivoNarrow.className} text-[11px] font-medium tracking-[0.16em] text-black/55 uppercase dark:text-white/55`}
                  >
                    {column.heading}
                  </p>
                  <ul className="mt-4 flex flex-col gap-4">
                    {column.items.map((item) => (
                      <li key={item.title}>
                        <Link href={item.href} onClick={() => setOpenPanel(null)} className="block">
                          <span>
                            <span className="block text-sm font-medium text-black dark:text-white">{item.title}</span>
                            <span
                              className={`${archivoNarrow.className} mt-0.5 block text-[13px] leading-snug tracking-[0.08em] text-black/60 uppercase dark:text-white/60`}
                            >
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {activePanel.status ? (
                <div className="relative z-10">
                  <p
                    className={`${archivoNarrow.className} text-[11px] font-medium tracking-[0.16em] text-black/55 uppercase dark:text-white/55`}
                  >
                    {activePanel.status.heading}
                  </p>
                  <p className="mt-4 flex items-center gap-2 text-sm font-medium text-black dark:text-white">
                    <Check aria-hidden className="size-4 shrink-0 text-[#0052FF] dark:text-[#7AA5FF]" strokeWidth={2} />
                    {activePanel.status.title}
                  </p>
                  <div aria-hidden className="mt-3 flex items-end gap-[2px]">
                    {Array.from({ length: 96 }, (_, i) => (
                      <span
                        key={i}
                        className={`h-[21px] flex-1 ${
                          i % 11 === 0 ? "bg-black/25 dark:bg-white/25" : "bg-[#0052FF]"
                        }`}
                      />
                    ))}
                  </div>
                  <ul className="mt-4">
                    {activePanel.status.services.map((service) => (
                      <li
                        key={service.name}
                        className="flex items-center justify-between border-t border-dotted border-black/20 py-2.5 dark:border-white/20"
                      >
                        <span className="flex items-center gap-2">
                          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[#0052FF]" />
                          <span className="text-sm font-medium text-black dark:text-white">
                            {service.name}
                          </span>
                        </span>
                        <span className="flex items-center gap-1">
                          <span
                            className={`${archivoNarrow.className} text-[11px] font-medium tracking-[0.14em] text-black/50 uppercase dark:text-white/50`}
                          >
                            {service.status}
                          </span>
                          <ChevronRight aria-hidden className="size-3.5 text-black/35 dark:text-white/35" />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={activePanel.status.href}
                    onClick={() => setOpenPanel(null)}
                    className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-black transition-colors hover:text-[#0052FF] dark:text-white dark:hover:text-[#7AA5FF]"
                  >
                    {activePanel.status.cta}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 text-[#0052FF] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#7AA5FF]"
                    />
                  </Link>
                </div>
              ) : null}

                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div
          aria-hidden={!menuOpen}
          className={`relative z-50 grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
            menuOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <nav aria-label="Mobile" className="border-t border-black/10 bg-[#F4F4F5] dark:border-white/15 dark:bg-[#111113]">
              <div className="mx-auto flex w-full max-w-6xl flex-col px-5 py-2 sm:px-8">
                {NAV_ITEMS.map((item) => {
                  const panel = NAV_PANELS[item.label];
                  if (!panel) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="border-b border-black/5 py-3 text-sm font-medium text-black/80 transition-colors last:border-b-0 hover:text-black dark:border-white/5 dark:text-white/80 dark:hover:text-white"
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  const expanded = mobilePanel === item.label;
                  return (
                    <div key={item.label} className="border-b border-black/5 dark:border-white/5">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setMobilePanel(expanded ? null : item.label)}
                        className="flex w-full items-center py-3 text-left text-sm font-medium text-black/80 transition-colors hover:text-black dark:text-white/80 dark:hover:text-white"
                      >
                        <span>
                          {item.label}{" "}
                          <span
                            aria-hidden="true"
                            className={`inline-block text-[#0052FF] transition-transform duration-300 ease-out motion-reduce:transition-none dark:text-white ${expanded ? "rotate-45" : ""}`}
                          >
                            +
                          </span>
                        </span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                          expanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-4">
                            {panel.columns.map((column) => (
                              <div key={column.heading} className="mt-3">
                                <p
                                  className={`${archivoNarrow.className} text-[11px] font-medium tracking-[0.16em] text-black/55 uppercase dark:text-white/55`}
                                >
                                  {column.heading}
                                </p>
                                <ul className="mt-2 flex flex-col">
                                  {column.items.map((sub) => (
                                    <li key={sub.title}>
                                      <Link
                                        href={sub.href}
                                        onClick={() => {
                                          setMenuOpen(false);
                                          setMobilePanel(null);
                                        }}
                                        className="block py-1.5"
                                      >
                                        <span className="block text-sm font-medium text-black dark:text-white">
                                          {sub.title}
                                        </span>
                                        <span
                                          className={`${archivoNarrow.className} mt-0.5 block text-[12px] leading-snug tracking-[0.08em] text-black/60 uppercase dark:text-white/60`}
                                        >
                                          {sub.description}
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
