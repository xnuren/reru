import type { Metadata } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono, Manrope, Mona_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { LoadingScreen } from "@/components/landing/loading-screen";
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

export const metadata: Metadata = {
  title: "reru.io — Email validation, warmup, and deliverability",
  description:
    "Validate addresses, warm inboxes, test placement, preview across clients, and draft templates with AI.",
};

export const viewport = {
  themeColor: "#05070D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("dark bg-background", monaSans.variable, manrope.variable, jetbrainsMono.variable, overusedGrotesk.variable, heming.variable)}
    >
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
