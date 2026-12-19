import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Archivo_Narrow } from "next/font/google";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Horizontal dotted rule closing the section, frame edge to frame edge. */
const DOTTED_RULE_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
} as const;

const TITLE_CLASS =
  "font-[family-name:var(--font-manrope)] text-[28px] font-medium leading-[1.12] tracking-tight sm:text-[32px]";

const BODY_CLASS = `${archivoNarrow.className} text-[15px] leading-relaxed tracking-[0.02em] uppercase`;

/** Card surface — identical step in both themes (light grey / near-black). */
const CARD_CLASS = "bg-[#F4F4F5] dark:bg-[#111113]";

const PROVIDERS = [
  { src: "/logos/mail/yahoo.svg", label: "Yahoo" },
  { src: "/logos/mail/gmail.svg", label: "Gmail" },
  { src: "/logos/mail/microsoftoutlook.svg", label: "Outlook" },
  { src: "/logos/mail/protonmail.svg", label: "Proton" },
  { src: "/logos/mail/aol.svg", label: "AOL" },
  { src: "/logos/mail/zoho.svg", label: "Zoho Mail" },
  { src: "/logos/mail/webde.svg", label: "Web.de" },
  { src: "/logos/mail/gmx.svg", label: "GMX" },
] as const;

const VERDICTS = [
  { name: "Inbox", swatch: "bg-[#0052FF]", desc: "Landed in the primary inbox" },
  { name: "Spam", swatch: "bg-black dark:bg-white", desc: "Filtered out of the inbox" },
  { name: "Missing", swatch: "bg-black/25 dark:bg-white/25", desc: "No verdict returned" },
] as const;

/** Two-tone card title: strong clause + muted clause. */
function TwoToneTitle({ strong, muted }: { strong: string; muted: string }) {
  return (
    <h3 className={TITLE_CLASS}>
      <span className="text-black dark:text-white">{strong} </span>
      <span className="text-black/40 dark:text-white/40">{muted}</span>
    </h3>
  );
}

/**
 * Informational bento for the checker page — a wide blue card over a
 * stepped horizontal blue-band meter background, large grey drifting
 * provider icons, full-bleed verdict colour patches, and a
 * fix-it-before-you-send card with a segmented CTA to the validator.
 */
export function CheckerBento() {
  return (
    <section
      id="results"
      aria-label="Reading spam checker results"
      className="relative -mx-5 scroll-mt-10 py-16 sm:-mx-8 sm:py-20 md:-mx-10 md:py-24"
    >
      <div data-reveal className="relative px-11 sm:px-14 md:px-16">
        <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-medium leading-[1.06] tracking-tight text-black sm:text-5xl dark:text-white lg:text-6xl">
          <span className="block">Inbox, spam, or missing —</span>
          <span className="block bg-gradient-to-b from-black/35 to-black bg-clip-text pb-[0.14em] -mb-[0.14em] text-transparent dark:from-white/35 dark:to-white">
            see it in every mail app.
          </span>
        </h2>
      </div>

      <div
        data-reveal
        className="relative mt-12 grid grid-cols-[minmax(0,1fr)] gap-3 px-11 sm:mt-16 sm:px-14 md:grid-cols-2 md:px-16 lg:grid-cols-3"
      >
        {/* Wide blue card — stepped horizontal blue-band meter background */}
        <article className="relative flex min-h-[340px] flex-col overflow-hidden bg-[#0052FF] p-6 sm:min-h-[380px] sm:p-8 md:col-span-2 lg:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[48%] flex-col justify-end"
          >
            <span className="w-full flex-1 bg-[#2E72FF]" />
            <span className="w-[86%] flex-1 bg-[#7AA5FF]" />
            <span className="w-[94%] flex-1 bg-[#C9DCFF]" />
            <span className="w-[72%] flex-1 bg-[#EAF1FF]" />
          </div>
          <h3 className={`relative z-10 max-w-md ${TITLE_CLASS}`}>
            <span className="text-white">Inbox, spam, or missing. </span>
            <span className="text-white/60">One test, eight answers.</span>
          </h3>
          <p className={`relative z-10 mt-4 max-w-sm ${BODY_CLASS} text-white/70`}>
            We send your test to eight mail apps and show where each one puts it — inbox,
            spam, or missing.
          </p>
        </article>

        {/* Provider icons — large grey marks only, drifting diagonally */}
        <article className={`${CARD_CLASS} relative flex flex-col overflow-hidden p-6 sm:p-8`}>
          <TwoToneTitle strong="Eight mail apps." muted="One test address." />
          <p className="sr-only">
            Tested across {PROVIDERS.map((provider) => provider.label).join(", ")}.
          </p>
          <div aria-hidden className="mt-8 flex flex-wrap items-center gap-6">
            {PROVIDERS.map((provider) => (
              <span
                key={provider.src}
                className="block size-14 bg-black/40 dark:bg-white/40"
                style={{
                  WebkitMaskImage: `url(${provider.src})`,
                  maskImage: `url(${provider.src})`,
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                }}
              />
            ))}
          </div>
        </article>

        {/* Verdict colours — full-bleed horizontal patches only */}
        <article className={`${CARD_CLASS} relative flex flex-col overflow-hidden p-6 sm:p-8`}>
          <TwoToneTitle strong="Reading the result." muted="Three results." />
          <div aria-hidden className="-mx-6 -mb-6 mt-6 flex flex-1 flex-col sm:-mx-8 sm:-mb-8">
            {VERDICTS.map((verdict) => (
              <span key={verdict.name} className={`h-16 w-full flex-1 ${verdict.swatch}`} />
            ))}
          </div>
        </article>

        {/* Fix it before you send — wide card with segmented CTA */}
        <article className={`${CARD_CLASS} relative flex flex-col p-6 sm:p-8 md:col-span-2`}>
          <TwoToneTitle strong="Fix it before you send." muted="Fix it, test it, send it." />
          <p className={`${BODY_CLASS} mt-4 max-w-xl text-black/55 dark:text-white/55`}>
            If it lands in spam, don&apos;t worry — fix the flagged bits, clean your list, warm up
            your sending address, and test again before the real send.
          </p>
          <div className="mt-8">
            <Link
              href="/products/validator"
              className="group inline-flex items-stretch gap-[3px] font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight"
            >
              <span className="inline-flex h-10 items-center bg-black px-4 text-white transition-colors group-hover:bg-black/85 dark:bg-white dark:text-black dark:group-hover:bg-white/90">
                Try your first 5 tests free
              </span>
              <span
                aria-hidden
                className="inline-flex h-10 w-10 items-center justify-center bg-[#0052FF] text-white transition-colors group-hover:bg-[#0047db]"
              >
                <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>
        </article>
      </div>

      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={DOTTED_RULE_STYLE} />
    </section>
  );
}
