import type { Metadata } from "next";
import { Geist, Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

import MusicPlayer from "@/components/MusicPlayer";
import PortfolioShell from "@/components/layout/PortfolioShell";
import StructuredData from "@/components/seo/StructuredData";
import SiteChrome from "@/components/layout/SiteChrome";
import { cn } from "@/lib/utils";

// Geist is the inherited default (Tailwind `font-sans` / `font-body` →
// --font-sans): the CMS (/login, /dashboard), the 404 heading, separators and
// glyph fallbacks render in it.
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

// Site type: bound to --fd / --fb / --fm in globals.css. Weights are the ones
// the pages actually render (Syne 700/800, Inter 400/500/600, JetBrains Mono
// 400/500).
const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-syne",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});
const title = "Siddartho Sarker Bipro — Software Engineer";
const description =
  "Software engineer building full-stack products and AI agent tools. Dhaka, Bangladesh.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://siddartho.vercel.app"),
  openGraph: {
    title,
    description,
    url: "https://siddartho.vercel.app",
    siteName: "Siddartho Sarker Bipro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        syne.variable,
        inter.variable,
        jetbrainsMono.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body className="font-body antialiased bg-brand-bg text-brand-text">
        <StructuredData />
        <PortfolioShell>
          <SiteChrome>{children}</SiteChrome>
        </PortfolioShell>
        <MusicPlayer />
      </body>
    </html>
  );
}
