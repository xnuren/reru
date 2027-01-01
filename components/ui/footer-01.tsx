import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Archivo_Narrow } from "next/font/google";

import RodBackground from "@/components/landing/rod-background";
import { CookieSettingsLink } from "@/components/landing/cookie-settings-link";
import { cn } from "@/lib/utils";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/* Layout primitive (Container), flattened from the shared `section` helper. */
const containerWidths = {
  narrow: "max-w-3xl",
  default: "max-w-[1860px]",
  wide: "max-w-7xl",
};

interface ContainerProps extends React.ComponentProps<"div"> {
  width?: keyof typeof containerWidths;
}

function Container({ width = "default", className, ...props }: ContainerProps) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full px-5 sm:px-8 md:px-10", containerWidths[width], className)}
      {...props}
    />
  );
}

/*
 * Brand icons for social links, flattened from the shared `social-icons` helper.
 * lucide-react dropped its brand icons in 1.0, so these are used instead.
 * Paths come from Simple Icons (CC0).
 */
type IconProps = React.ComponentProps<"svg">;

function BrandIcon({ d, ...props }: IconProps & { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d={d} />
    </svg>
  );
}

function XIcon(props: IconProps) {
  return (
    <BrandIcon
      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z"
      {...props}
    />
  );
}

const socials = [{ name: "X", icon: XIcon }];

export default function Footer01() {
  return (
    <footer className="font-[family-name:var(--font-overused-grotesk)] relative z-30 w-full overflow-hidden bg-white text-black dark:bg-[#05070D] dark:text-white">
      {/* Hero's rod artwork, contained to a strip at the footer's bottom edge.
          It never bleeds above the footer into the sections above. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0px,black_80px)]">
        <RodBackground bg="bg-white dark:bg-[#05070D]" className="z-0" />
        {/* Wash the artwork so footer text stays readable over it */}
        <div aria-hidden className="absolute inset-0 bg-white/70 dark:bg-[#05070D]/70" />
      </div>

      {/* Dotted grid lines running the full height of the footer, fading
          away only towards the top. Positioned in the gaps between the
          columns below (1.4fr/1fr/1fr/1fr/auto with 32px gaps inside 40px
          container padding), so no element sits on a line. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_35%)] lg:block"
      >
        {[
          "calc(56px + (100% - 290px) * 0.31818)",
          "calc(88px + (100% - 290px) * 0.54545)",
          "calc(120px + (100% - 290px) * 0.77273)",
          "calc(100% - 138px)",
        ].map((left) => (
          <span
            key={left}
            className="absolute inset-y-0 w-px"
            style={{
              left,
              backgroundImage:
                "repeating-linear-gradient(to bottom, var(--dot-line) 0px, var(--dot-line) 2px, transparent 2px, transparent 8px)",
            }}
          />
        ))}
      </div>

      <Container data-reveal className="relative z-10 pt-12 sm:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:gap-8">
          {/* Brand */}
          <div className="flex max-w-sm flex-col gap-5">
            <Link
              href="/"
              className="shrink-0 self-start font-[family-name:var(--font-heming)] text-sm font-medium tracking-tight text-black dark:text-white"
            >
              reru
            </Link>
            <p className={`${archivoNarrow.className} -mt-3 text-[11px] leading-relaxed tracking-[0.14em] text-black/50 uppercase dark:text-white/50`}>
              NUREN CLOUD PVT LTD
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="flex flex-col gap-3">
            <h3 className={`${archivoNarrow.className} text-[10px] font-medium tracking-[0.2em] text-black/40 dark:text-white/40 uppercase`}>
              Navigation
            </h3>
            <ul className="space-y-2 text-[15px]">
              {[
                { label: "Home", href: "/" },
                { label: "Products", href: "#product" },
                { label: "Pricing", href: "/pricing" },
                { label: "FAQ", href: "#faq" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="leading-6 text-black/75 dark:text-white/75 transition-colors hover:text-black dark:hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Product */}
          <nav aria-label="Product" className="flex flex-col gap-3">
            <h3 className={`${archivoNarrow.className} text-[10px] font-medium tracking-[0.2em] text-black/40 dark:text-white/40 uppercase`}>
              Product
            </h3>
            <ul className="space-y-2 text-[15px]">
              {[
                { label: "Email Validator", href: "/products/validator" },
                { label: "Spam Checker", href: "/products/checker" },
                { label: "Domain Warmup", href: "/products/warmup" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="leading-6 text-black/75 dark:text-white/75 transition-colors hover:text-black dark:hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <h3 className={`${archivoNarrow.className} text-[10px] font-medium tracking-[0.2em] text-black/40 dark:text-white/40 uppercase`}>
              Social
            </h3>
            <div className="flex items-center gap-1">
              {socials.map(({ name, icon: Icon }) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="group inline-flex size-8 items-center justify-center rounded-none transition-colors"
                >
                  <Icon className="size-4 text-black/50 dark:text-white/50 transition-colors group-hover:text-[#0052ff]" />
                </a>
              ))}
            </div>
          </div>

          {/* Back to top */}
          <div className="flex flex-col gap-3 sm:items-end">
            <span className={`${archivoNarrow.className} text-[10px] font-medium tracking-[0.2em] text-black/40 dark:text-white/40 uppercase`}>
              Back to top
            </span>
            <a
              href="#"
              aria-label="Back to top"
              className="flex size-8 items-center justify-center bg-black/[0.06] text-black/70 transition-colors hover:bg-black/10 hover:text-black dark:hover:text-white dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15 dark:hover:text-white"
            >
              <ArrowUp className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`${archivoNarrow.className} relative mt-14 grid grid-cols-1 gap-3 pt-5 text-[10px] tracking-[0.18em] text-black/40 dark:text-white/40 uppercase sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_82px] lg:gap-8`}>
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, var(--dot-line-strong) 0px, var(--dot-line-strong) 2px, transparent 2px, transparent 8px)",
              maskImage: "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)",
            }}
          />
          <div className="flex flex-col gap-2 lg:col-start-4">
            <a href="/legal/privacy-policy" className="underline underline-offset-4 transition-colors hover:text-black dark:hover:text-white">
              Privacy Policy
            </a>
            <a href="/legal/terms-and-conditions" className="underline underline-offset-4 transition-colors hover:text-black dark:hover:text-white">
              Terms of Use
            </a>
            <a href="/legal/refund-policy" className="underline underline-offset-4 transition-colors hover:text-black dark:hover:text-white">
              Refund Policy
            </a>
            <CookieSettingsLink className="text-left underline underline-offset-4 transition-colors hover:text-black dark:hover:text-white" />
          </div>
        </div>

        {/* Giant wordmark, cropped at the footer's bottom edge */}
        <div
          aria-hidden
          className="pointer-events-none -mb-[0.3em] mt-6 select-none text-center font-[family-name:var(--font-heming)] text-[clamp(7rem,24vw,24rem)] leading-[0.8] tracking-tight text-transparent bg-gradient-to-b from-black/30 via-black/10 dark:from-white/30 dark:via-white/10 to-transparent bg-clip-text"
        >
          reru
        </div>
      </Container>
    </footer>
  );
}
