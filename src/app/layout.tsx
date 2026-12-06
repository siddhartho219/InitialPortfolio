import type { Metadata } from "next";
import { Space_Grotesk, Geist } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

import MusicPlayer from "@/components/MusicPlayer";
import PortfolioShell from "@/components/layout/PortfolioShell";
import StructuredData from "@/components/seo/StructuredData";
import SiteChrome from "@/components/layout/SiteChrome";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geistSans = GeistSans;

const title = "Siddartho Sarker Bipro — Software & AI Engineer";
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
        spaceGrotesk.variable,
        geistSans.variable,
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
