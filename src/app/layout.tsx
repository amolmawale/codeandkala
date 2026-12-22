import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/db";
import { getAppEnv, isLive } from "@/lib/env";
import {
  buildOrganizationJsonLd,
  DEFAULT_OG_IMAGE,
  getSiteUrl,
  LIVE_SITE_URL,
  SITE_NAME,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SiteChrome } from "@/components/SiteChrome";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F3ED",
};

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  adjustFontFallback: true,
});

const notoDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-deva",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  return {
    ...baseMetadata,
    metadataBase: new URL(siteUrl),
    authors: [{ name: SITE_NAME, url: siteUrl }],
    // Keep development and preview copies out of search results.
    robots: isLive()
      ? undefined
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

const baseMetadata: Metadata = {
  metadataBase: new URL(LIVE_SITE_URL),
  title: {
    default: "Code & कला (Code & Kala) — Digital Invitations & Website Development",
    template: "%s | Code & कला",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  description:
    "Code & कला (Code & Kala) is a creative digital agency in India crafting bespoke digital invitation websites, modern business & portfolio websites, and brand identities.",
  keywords: [
    "Code & कला",
    "Code & Kala",
    "Code and Kala",
    "digital invitation websites",
    "wedding invitation website",
    "birthday digital invitation",
    "engagement digital invitation",
    "website development India",
    "creative digital agency Mumbai",
    "brand identity design",
  ],
  authors: [{ name: SITE_NAME, url: LIVE_SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Creative Digital Agency",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/",
    title: "Code & कला (Code & Kala) — Where Creativity Meets Technology.",
    description:
      "Bespoke digital invitation websites, custom website development, and creative brand design for celebrations and businesses.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Code & Kala — Where Creativity Meets Technology.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Code & कला (Code & Kala) — Where Creativity Meets Technology.",
    description:
      "Bespoke digital invitation websites, custom website development, and creative brand design.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${cormorant.variable} ${notoDevanagari.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ck-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.dataset.theme='dark';}else{document.documentElement.dataset.theme='light';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F7F3ED] text-[#242424] antialiased selection:bg-[#B9684B]/20 selection:text-[#242424]">
        <JsonLd data={buildOrganizationJsonLd(settings)} />
        <SiteChrome settings={settings} appEnv={getAppEnv()}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
