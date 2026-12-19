import { Terminal, type LucideIcon } from "lucide-react";

export type ValidatorApiCardData = {
  titleStrong: string;
  titleMuted: string;
  languages: readonly {
    id: string;
    name: string;
    iconSrc?: string;
  }[];
};

/** Glyph fallbacks for languages without a downloaded brand mark. */
const FALLBACK_ICONS: Record<string, LucideIcon> = {
  cli: Terminal,
};

/**
 * "Connect Validator Using API" card — two-tone title and a row of
 * transparent, icon-only language chips (Node.js, PHP, Rust, Go, Java,
 * Ruby, Python, CLI; names live in `aria-label`s). No eyebrow, no code
 * panel, no docs link. Brand marks from `public/logos/integrations/`
 * (Java = the official steaming-cup logo), CLI a terminal glyph.
 */
export function ValidatorApiCard({ data }: { data: ValidatorApiCardData }) {
  return (
    <article className="flex flex-col bg-[#F4F4F5] p-6 sm:p-8 dark:bg-[#111113]">
      <h3 className="font-[family-name:var(--font-manrope)] text-[28px] font-medium leading-[1.12] tracking-tight sm:text-[32px]">
        <span className="text-black dark:text-white">{data.titleStrong} </span>
        <span className="text-black/40 dark:text-white/40">{data.titleMuted}</span>
      </h3>

      <ul aria-label="API client languages" className="mt-auto flex flex-wrap gap-1.5 pt-10">
        {data.languages.map((language) => {
          const FallbackIcon = FALLBACK_ICONS[language.id];
          return (
            <li
              key={language.id}
              aria-label={language.name}
              className="flex min-h-14 items-center bg-transparent px-2.5"
            >
              {language.iconSrc ? (
                <span
                  aria-hidden
                  className="block size-10 bg-black dark:bg-white"
                  style={{
                    WebkitMaskImage: `url(${language.iconSrc})`,
                    maskImage: `url(${language.iconSrc})`,
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />
              ) : FallbackIcon ? (
                <FallbackIcon aria-hidden className="size-10 text-black dark:text-white" strokeWidth={1.25} />
              ) : null}
            </li>
          );
        })}
      </ul>

    </article>
  );
}
