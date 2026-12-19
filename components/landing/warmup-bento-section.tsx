import type { ComponentType } from "react";
import { Archivo_Narrow } from "next/font/google";
import { LayoutGrid } from "lucide-react";

/** Archivo Narrow for every label/body in this section — always uppercase. */
const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/**
 * Bento under the 3D warmup hero, in the shape of the Sphere reference
 * section: black-to-white gradient band, large two-line heading, two equal cards with widget
 * art up top and text pinned to the bottom, one full-width card with a
 * slow-drifting provider tile stack — rebuilt on reru tokens (Manrope, sharp
 * corners, brand blue instead of the reference's green).
 */

export type WarmupBentoTopCardData = {
  id: "time" | "rate";
  title: string;
  body: string;
};

export type WarmupBentoWideCardData = {
  eyebrow: string;
  titleLines: [string, string];
  body: string;
};

export const WARMUP_BENTO_TOP_CARDS: WarmupBentoTopCardData[] = [
  {
    id: "time",
    title: "Warmup Time",
    body: "A steady ramp over up to 28 days, so providers learn to trust a new domain before the first real campaign ever sends.",
  },
  {
    id: "rate",
    title: "Warmup Rate",
    body: "Daily volume climbs in small, safe steps — sending handled for you, never a sudden burst that trips spam filters.",
  },
];

export const WARMUP_BENTO_WIDE_CARD: WarmupBentoWideCardData = {
  eyebrow: "Reputation",
  titleLines: ["Keep your reputation.", "Just add warmup."],
  body: "Sender score, inbox placement and blocklist checks, watched daily in one place.",
};

/** Horizontal dotted rule under the section (2px dots, 8px pitch); the token
 *  adapts so it stays visible where the gradient meets the page ground. */
const DOTTED_RULE_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
} as const;

/** Card 1 art: two volume bars, Day 1 against Day 28. */
function TimeArt() {
  const bars = [
    { label: "Day 1", fill: "w-[28%]" },
    { label: "Day 28", fill: "w-[92%]" },
  ];
  return (
    <div className="relative flex flex-1 flex-col items-start justify-center gap-12 py-4">
      {bars.map((bar) => (
        <div
          key={bar.label}
          className="relative h-1.5 w-full bg-white/10 sm:h-2.5"
        >
          <span className={`absolute inset-y-0 left-0 bg-[#0052FF] ${bar.fill}`} />
        </div>
      ))}
    </div>
  );
}

/** Card 2 art: ramp readout with a day ruler and stage chips. */
function RateArt() {
  return (
    <div className="flex-1 pt-1">
      <p className="text-white">
        <span className="text-5xl leading-none font-medium tracking-tight sm:text-6xl">100%</span>{" "}
        <span
          className={`${archivoNarrow.className} text-lg tracking-[0.04em] text-white/50 uppercase`}
        >
          full volume
        </span>
      </p>
      <div aria-hidden className="mt-7 flex w-full items-end">
        {Array.from({ length: 28 }).map((_, i) => (
          <span key={i} className="flex flex-1 items-end">
            <span className={i === 21 ? "h-7 w-[2px] bg-[#0052FF]" : "h-4 w-px bg-white/25"} />
          </span>
        ))}
      </div>
      <p
        className={`${archivoNarrow.className} mt-7 text-base leading-relaxed tracking-[0.04em] text-white/40 uppercase`}
      >
        Daily send volume
        <br />
        <span className="text-white/60">Enforced automatically · Ramp ·· 28 days</span>
      </p>
    </div>
  );
}

const TOP_ART: Record<WarmupBentoTopCardData["id"], ComponentType> = {
  time: TimeArt,
  rate: RateArt,
};

function TopCard({ card }: { card: WarmupBentoTopCardData }) {
  const Art = TOP_ART[card.id];
  return (
    <article className="flex min-h-[360px] flex-col bg-[#111113] p-6 sm:min-h-[400px] sm:p-7">
      <Art />
      <div className="mt-8">
        <h3 className="text-xl font-medium tracking-tight text-white sm:text-2xl">{card.title}</h3>
        <p
          className={`${archivoNarrow.className} mt-2 max-w-md text-base leading-relaxed tracking-[0.02em] text-white/50 uppercase`}
        >
          {card.body}
        </p>
      </div>
    </article>
  );
}

/**
 * Providers for the wide card's tile stack — fetched brand icons rendered
 * as uniform white masks on transparent tiles (no brand backgrounds).
 * Files live in `public/logos/providers/`; generic Workspace has no mark,
 * so it falls back to a Lucide grid glyph.
 */
type Provider = {
  name: string;
  icon?: string;
};

const PROVIDERS: Provider[] = [
  { name: "Amazon AWS", icon: "/logos/providers/amazonaws.svg" },
  { name: "Mailchimp", icon: "/logos/providers/mailchimp.svg" },
  { name: "Mailgun", icon: "/logos/providers/mailgun.svg" },
  { name: "Resend", icon: "/logos/providers/resend.svg" },
  { name: "Workspace" },
  { name: "Brevo", icon: "/logos/providers/brevo.svg" },
  { name: "Google Workspace", icon: "/logos/providers/google.svg" },
  { name: "Office365", icon: "/logos/providers/microsoft.svg" },
  { name: "Postmark", icon: "/logos/providers/postmark.svg" },
  { name: "Zoho", icon: "/logos/providers/zoho.svg" },
];

function ProviderMark({ provider }: { provider: Provider }) {
  if (provider.icon) {
    return (
      <span
        aria-hidden
        className="size-16 shrink-0 sm:size-20"
        style={{
          backgroundColor: "#FFFFFF",
          WebkitMaskImage: `url(${provider.icon})`,
          maskImage: `url(${provider.icon})`,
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
  return <LayoutGrid aria-hidden strokeWidth={1.5} className="size-12 shrink-0 text-white sm:size-14" />;
}

function WideCard({ card }: { card: WarmupBentoWideCardData }) {
  return (
    <article className="relative flex min-h-[360px] flex-col overflow-hidden bg-[#111113] sm:min-h-[400px] lg:flex-row">
      <div className="flex flex-col p-6 sm:p-7 lg:flex-1">
        <span
          className={`${archivoNarrow.className} inline-flex w-fit bg-white/10 px-2 py-1 text-xs font-medium tracking-[0.08em] text-white/60 uppercase`}
        >
          {card.eyebrow}
        </span>
        <h3 className="mt-5 font-[family-name:var(--font-manrope)] text-2xl leading-snug font-medium tracking-tight text-white sm:text-[28px]">
          {card.titleLines.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </h3>
        <p
          className={`${archivoNarrow.className} mt-auto max-w-sm pt-10 text-base leading-relaxed tracking-[0.02em] text-white/50 uppercase`}
        >
          {card.body}
        </p>
      </div>

      {/* Provider tiles on theme-matched brand backgrounds: absolutely
          positioned slow vertical drift on desktop (edge-faded mask, so the
          track never stretches the card), static wrapped row below lg. */}
      <div className="relative overflow-hidden px-6 pt-2 pb-6 lg:w-[400px] lg:shrink-0 lg:px-10 lg:py-0">
        <div
          aria-hidden
          className="absolute inset-0 hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] lg:block"
        >
          <div
            className="warmup-tile-scroll absolute top-0 left-0 flex w-full flex-col items-center"
            style={{ animationDuration: "72s" }}
          >
            {[...PROVIDERS, ...PROVIDERS].map((provider, i) => (
              <span
                key={i}
                title={provider.name}
                className="mb-4 flex size-28 shrink-0 items-center justify-center px-3"
              >
                <ProviderMark provider={provider} />
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 lg:hidden">
          {PROVIDERS.map((provider) => (
            <span
              key={provider.name}
              title={provider.name}
              aria-hidden
              className="flex size-20 items-center justify-center sm:size-24"
            >
              <ProviderMark provider={provider} />
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function WarmupBentoSection({
  headingLines = ["The warmup engine built", "on data, not guesswork"],
  topCards = WARMUP_BENTO_TOP_CARDS,
  wideCard = WARMUP_BENTO_WIDE_CARD,
}: {
  headingLines?: [string, string];
  topCards?: WarmupBentoTopCardData[];
  wideCard?: WarmupBentoWideCardData;
} = {}) {
  return (
    <section aria-label="Warmup time, rate and reputation" className="warmup-bento-bg relative">
      <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 px-5 pt-16 pb-16 sm:px-8 sm:pt-20 sm:pb-20 md:px-10 md:pt-24 md:pb-24 dark:border-white/10">
        <h2 className="max-w-3xl font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-pretty text-white sm:text-5xl sm:leading-[1.05] lg:text-6xl">
          {headingLines.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </h2>
        <div className="mt-12 grid gap-3 sm:mt-16 lg:grid-cols-2">
          {topCards.map((card) => (
            <TopCard key={card.id} card={card} />
          ))}
        </div>
        <div className="mt-3">
          <WideCard card={wideCard} />
        </div>
      </div>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={DOTTED_RULE_STYLE} />
    </section>
  );
}
