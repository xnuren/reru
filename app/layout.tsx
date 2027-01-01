import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { JetBrains_Mono, Manrope, Mona_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { LoadingScreen } from "@/components/landing/loading-screen";
import { CookieConsent } from "@/components/landing/cookie-consent";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

const overusedGrotesk = localFont({
  src: "../public/fonts/OverusedGrotesk-VF.ttf",
  variable: "--font-overused-grotesk",
  display: "swap",
  weight: "200 900",
});

const heming = localFont({
  src: "../public/fonts/Heming Variable.ttf",
  variable: "--font-heming",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#05070D" },
  ],
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  title: "reru.io — Email validation, warmup, and deliverability",
  description:
    "Validate addresses, warm inboxes, test placement, preview across clients, and draft templates with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(monaSans.variable, manrope.variable, jetbrainsMono.variable, overusedGrotesk.variable, heming.variable)}
    >
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){var m=window.matchMedia('(prefers-color-scheme: dark)');var f=function(){document.documentElement.classList.toggle('dark',m.matches)};f();if(m.addEventListener)m.addEventListener('change',f);})();`,
          }}
        />
        <LoadingScreen />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}