import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Archivo_Narrow } from "next/font/google";

import { Input } from "@/components/ui/input";
import RodBackground from "@/components/landing/rod-background";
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

function GitHubIcon(props: IconProps) {
  return (
    <BrandIcon
      d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"
      {...props}
    />
  );
}

function LinkedInIcon(props: IconProps) {
  return (
    <BrandIcon
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      {...props}
    />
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

function YouTubeIcon(props: IconProps) {
  return (
    <BrandIcon
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
      {...props}
    />
  );
}

const socials = [
  { name: "GitHub", icon: GitHubIcon },
  { name: "X", icon: XIcon },
  { name: "LinkedIn", icon: LinkedInIcon },
  { name: "YouTube", icon: YouTubeIcon },
];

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
          {/* Brand, blurb and signup */}
          <div className="flex max-w-sm flex-col gap-5">
            <Link
              href="/"
              className="shrink-0 self-start font-[family-name:var(--font-heming)] text-sm font-medium tracking-tight text-black dark:text-white"
            >
              reru
            </Link>
            <p
              className={`${archivoNarrow.className} text-[12px] leading-relaxed tracking-[0.08em] text-black/40 dark:text-white/40 uppercase`}
            >
              Tools to validate email lists and improve deliverability. One product update a month,
              never spam.
            </p>
            <form className="flex items-center gap-3 border-b border-black/25 dark:border-white/25 pb-2.5" action="#">
              <label htmlFor="footer-01-email" className="sr-only">
                Email address
              </label>
              <Input
                id="footer-01-email"
                type="email"
                required
                placeholder="Enter your email"
                autoComplete="email"
                className="h-8 flex-1 bg-transparent px-3 text-[15px] text-black placeholder:text-black/35 dark:bg-transparent dark:text-white dark:placeholder:text-white/35 focus-visible:ring-0"
              />
              <button
                type="submit"
                className="group inline-flex h-7 items-center justify-center gap-1.5 bg-black px-3 font-[family-name:var(--font-overused-grotesk)] text-[13px] font-normal tracking-tight text-white transition-colors hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90"
              >
                Sign up
                <ArrowUpRight
                  className="size-3.5 text-[#7aa5ff] dark:text-[#0052FF] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </button>
            </form>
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
                { label: "Platform", href: "#product" },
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
              <p>reru — Email validation and deliverability tools</p>
          <div className="flex flex-col gap-2 lg:col-start-4">
            <a href="#" className="underline underline-offset-4 transition-colors hover:text-black dark:hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="underline underline-offset-4 transition-colors hover:text-black dark:hover:text-white">
              Terms of Use
            </a>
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
