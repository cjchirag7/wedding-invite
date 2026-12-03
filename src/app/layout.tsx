import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Mukta,
  Noto_Serif_Devanagari,
  Playfair_Display,
} from "next/font/google";
import { WEDDING_CONFIG } from "@/config/wedding";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return WEDDING_CONFIG.seo.suggestedDomain;
}

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl()),
  title: WEDDING_CONFIG.seo.title,
  description: WEDDING_CONFIG.seo.description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  applicationName: "Chirag ❤️ Anshu — Chakravarti Vivah",
  appleWebApp: {
    capable: true,
    title: "Chirag ❤️ Anshu",
    statusBarStyle: "default",
  },
  openGraph: {
    title: WEDDING_CONFIG.seo.title,
    description: WEDDING_CONFIG.seo.description,
    siteName: "Chirag ❤️ Anshu | Chakravarti Vivah 2027",
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
  },
  twitter: {
    card: "summary_large_image",
    title: WEDDING_CONFIG.seo.title,
    description: WEDDING_CONFIG.seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF8EB",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${playfair.variable} ${cormorant.variable} ${notoDevanagari.variable} ${mukta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-dvh bg-ivory text-ink selection:bg-maroon/15 selection:text-burgundy overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
