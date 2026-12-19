import { GeistSerif } from "geist/font/serif";
import { Archivo_Narrow } from "next/font/google";
import { Bot, type LucideIcon } from "lucide-react";
import {
  ValidatorApiCard,
  type ValidatorApiCardData,
} from "@/components/landing/validator-api-card";

/**
 * "Why reru validator" bento — rebuilt from scratch on the reference
 * (dark farm-dashboard bento) structure, translated to reru tokens and
 * made theme-adaptive: a featured integrations card (wide) and an API connect card on top, then three bottom cards (pay-as-
 * AI-integration (MCP) card, centred accuracy stat card, blue free-trial card). Every
 * surface pairs light/dark (cards `#F4F4F5` / `#111113`). Titles are Manrope (two-tone:
 * strong + muted), bodies/labels Archivo Narrow uppercase. Square
 * corners, no borders — separation by background steps and gaps.
 * Visuals are decorative (`aria-hidden`) — card copy carries the claims.
 */

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export type ValidatorBentoData = {
  headingLines: readonly [string, string];
  featured: {
    titleStrong: string;
    titleMuted: string;
    integrations: readonly {
      name: string;
      iconSrc?: string;
      icon?: LucideIcon;
    }[];
  };
  apiCard: ValidatorApiCardData;
  mcp: {
    titleStrong: string;
    titleMuted: string;
    agents: readonly { name: string; iconSrc?: string }[];
    mcpLabel: string;
  };
  accuracy: {
    value: string;
    titleStrong: string;
    titleMuted: string;
  };
  header: {
    titleStrong: string;
    titleMuted: string;
  };
};

const TITLE_CLASS =
  "font-[family-name:var(--font-manrope)] text-[28px] font-medium leading-[1.12] tracking-tight sm:text-[32px]";

const BODY_CLASS = `${archivoNarrow.className} text-[15px] leading-relaxed tracking-[0.02em] uppercase`;

const LABEL_CLASS = `${archivoNarrow.className} text-[11px] font-medium tracking-[0.16em] uppercase`;

/** Card surface — identical step in both themes (light grey / near-black). */
const CARD_CLASS = "bg-[#F4F4F5] dark:bg-[#111113]";

/** Two-tone card title: strong clause + muted clause, reference-style. */
function TwoToneTitle({ strong, muted }: { strong: string; muted: string }) {
  return (
    <h3 className={TITLE_CLASS}>
      <span className="text-black dark:text-white">{strong} </span>
      <span className="text-black/40 dark:text-white/40">{muted}</span>
    </h3>
  );
}

/** Integration tile mark: brand logo as a monochrome CSS mask, or a Lucide glyph fallback. */
function IntegrationMark({
  item,
}: {
  item: ValidatorBentoData["featured"]["integrations"][number];
}) {
  if (item.iconSrc) {
    return (
      <span
        aria-hidden
        className="block size-12 bg-black dark:bg-white"
        style={{
          WebkitMaskImage: `url(${item.iconSrc})`,
          maskImage: `url(${item.iconSrc})`,
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    );
  }
  const Icon = item.icon;
  return Icon ? (
    <Icon aria-hidden className="size-12 text-black dark:text-white" strokeWidth={1.25} />
  ) : null;
}

/**
 * Slow horizontal integration marquee — the warmup tile-scroll pattern
 * rotated 90 degrees: duplicated track looping sideways, edge-faded
 * mask, flush to the featured card's left/right/bottom edges.
 */
function IntegrationsMarquee({
  items,
}: {
  items: ValidatorBentoData["featured"]["integrations"];
}) {
  return (
    <div
      aria-hidden
      className="mt-auto -mb-6 -ml-6 -mr-6 min-w-0 overflow-hidden pt-10 sm:-mb-8 sm:-ml-8 sm:-mr-8 lg:-mb-10 lg:-ml-10 lg:-mr-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="bento-marquee-x flex w-max gap-3 px-3">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex w-[215px] shrink-0 flex-col bg-white p-6 dark:bg-white/[0.05]">
            <IntegrationMark item={item} />
            <p className="mt-5 font-[family-name:var(--font-manrope)] text-xl font-medium tracking-tight text-black dark:text-white">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Agent tile mark: brand logo as a monochrome CSS mask, or a bot glyph fallback. */
function AgentMark({ agent }: { agent: ValidatorBentoData["mcp"]["agents"][number] }) {
  if (agent.iconSrc) {
    return (
      <span
        aria-hidden
        className="block size-9 bg-black dark:bg-white"
        style={{
          WebkitMaskImage: `url(${agent.iconSrc})`,
          maskImage: `url(${agent.iconSrc})`,
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    );
  }
  return <Bot aria-hidden className="size-9 text-black dark:text-white" strokeWidth={1.25} />;
}

export function ValidatorBento({ data }: { data: ValidatorBentoData }) {
  const [line1, line2] = data.headingLines;
  return (
    <section
      id="why-validator"
      className="relative -mx-5 scroll-mt-10 py-16 sm:-mx-8 sm:py-20 md:-mx-10 md:py-24"
      aria-label="Why reru validator"
    >
      <div data-reveal className="relative px-11 sm:px-14 md:px-16">
        <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-medium leading-[1.06] tracking-tight text-black sm:text-5xl dark:text-white lg:text-6xl">
          <span className="block">{line1}</span>
          <span className="block bg-gradient-to-b from-black/35 to-black bg-clip-text pb-[0.14em] -mb-[0.14em] text-transparent dark:from-white/35 dark:to-white">
            {line2}
          </span>
        </h2>
      </div>

      <div
        data-reveal
        className="relative mt-12 grid grid-cols-[minmax(0,1fr)] gap-3 px-11 sm:mt-16 sm:px-14 md:grid-cols-2 md:px-16 lg:grid-cols-3 lg:auto-rows-fr"
      >
        {/* Featured — cheapest pricing with pricing-panel visual */}
        <article className={`${CARD_CLASS} flex min-w-0 flex-col gap-10 p-6 sm:p-8 md:col-span-2 lg:col-span-2 lg:p-10`}>
          <h3 className="max-w-3xl font-[family-name:var(--font-manrope)] text-[32px] font-medium leading-[1.12] tracking-tight sm:text-4xl">
            <span className="text-black dark:text-white">{data.featured.titleStrong} </span>
            <span className="text-black/40 dark:text-white/40">{data.featured.titleMuted}</span>
          </h3>
          <IntegrationsMarquee items={data.featured.integrations} />
        </article>

        {/* Connect via API — language tabs with code snippets */}
        <ValidatorApiCard data={data.apiCard} />

        {/* Using AI to integrate — MCP card: agents under the title, giant grey MCP mark as background */}
        <article className={`${CARD_CLASS} relative flex flex-col gap-6 overflow-hidden p-6 sm:p-8`}>
          <span
            aria-hidden
            className="absolute -bottom-12 -right-8 block size-[300px] bg-black/[0.08] dark:bg-white/[0.08]"
            style={{
              WebkitMaskImage: "url(/logos/Model_Context_Protocol_logo.svg)",
              maskImage: "url(/logos/Model_Context_Protocol_logo.svg)",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
          <TwoToneTitle strong={data.mcp.titleStrong} muted={data.mcp.titleMuted} />
          <ul
            aria-label="Supported AI agents"
            className="relative z-10 flex flex-wrap items-center gap-4"
          >
            {data.mcp.agents.map((agent) => (
              <li
                key={agent.name}
                aria-label={agent.name}
                className="flex size-11 items-center justify-center"
              >
                <AgentMark agent={agent} />
              </li>
            ))}
          </ul>
          <p className="relative z-10 mt-auto font-[family-name:var(--font-manrope)] text-5xl font-semibold tracking-tight text-black dark:text-white">
            {data.mcp.mcpLabel}
          </p>
        </article>

        {/* Accuracy stat — cleared card, catchy two-tone header over Geist Serif figure at bottom-right in brand blue */}
        <article className={`${CARD_CLASS} @container relative flex flex-col p-6 sm:p-8`}>
          <TwoToneTitle strong={data.accuracy.titleStrong} muted={data.accuracy.titleMuted} />
          <div className="flex flex-1 flex-col items-end justify-end text-center">
            <p
              className={`${GeistSerif.className} text-[57cqw] leading-none tracking-tight whitespace-nowrap text-[#0052FF]`}
            >
              {data.accuracy.value}
            </p>
          </div>
        </article>

        {/* Blue accuracy-header card */}
        <article className="relative flex flex-col bg-[#0052FF] p-6 sm:p-8">
          <h3 className={TITLE_CLASS}>
            <span className="text-white">{data.header.titleStrong} </span>
            <span className="text-white/60">{data.header.titleMuted}</span>
          </h3>
        </article>
      </div>
    </section>
  );
}
