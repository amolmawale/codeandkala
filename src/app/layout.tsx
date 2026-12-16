import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/db";
import { getAppEnv, isLive } from "@/lib/env";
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
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-deva",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...baseMetadata,
    // Keep development and preview copies out of search results.
    robots: isLive()
      ? undefined
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

const baseMetadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "Code & कला — Where Creativity Meets Technology.",
    template: "%s | Code & कला",
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  description:
    "Code & कला is a creative digital agency crafting bespoke digital invitation websites, modern business & portfolio websites, and refined brand identities.",
  keywords: [
    "Code & कला",
    "digital invitation websites",
    "wedding invitation website",
    "birthday digital invitation",
    "website development India",
    "creative digital agency",
    "brand identity design",
  ],
  openGraph: {
    type: "website",
    siteName: "Code & कला",
    title: "Code & कला — Where Creativity Meets Technology.",
    description:
      "Bespoke digital invitation websites, modern website development, and creative brand design.",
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
        <SiteChrome settings={settings} appEnv={getAppEnv()}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
