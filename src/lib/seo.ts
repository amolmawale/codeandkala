import type { Metadata } from "next";
import { isLive } from "./env";
import type { SiteSettings } from "./types";

export const DEFAULT_OG_IMAGE = "/og-image.png";
export const SITE_NAME = "Code & कला (Code & Kala)";

/** Host that currently serves the public site. The apex domain has no DNS address. */
export const LIVE_SITE_URL = "https://www.codeandkala.com";

function normalizeSiteUrl(raw: string): string {
  return raw.trim().replace(/\/+$/, "");
}

function isLocalSiteUrl(url: string): boolean {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(url);
}

function isApexSiteUrl(url: string): boolean {
  return /^https?:\/\/codeandkala\.com$/i.test(url);
}

/**
 * Normalized canonical origin without trailing slash.
 * Live responses never publish localhost, even if a local build baked that value in.
 */
export function getSiteUrl(): string {
  const raw = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL || "");
  if (isLive()) {
    if (!raw || isLocalSiteUrl(raw) || isApexSiteUrl(raw)) return LIVE_SITE_URL;
    return raw;
  }
  return raw || "http://localhost:3000";
}

/**
 * Resolves a path or absolute URL against the canonical site origin.
 */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${normalized}`;
}

/**
 * Social link previews (WhatsApp, X, LinkedIn, Facebook) skip SVG images,
 * so fall back to our 1200x630 PNG banner whenever an asset is SVG or empty.
 */
export function resolveOgImage(imageUrl?: string | null): string {
  const trimmed = imageUrl?.trim();
  if (!trimmed || /\.svg(\?.*)?$/i.test(trimmed)) {
    return DEFAULT_OG_IMAGE;
  }
  return trimmed;
}

export interface PageMetadataOptions {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string | null;
  noIndex?: boolean;
}

/**
 * Builds consistent Next.js Metadata with canonical URL, Open Graph, and Twitter Card.
 */
export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords,
  image,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const resolvedTitle = absoluteTitle ?? `${title} | Code & कला`;
  const ogImage = resolveOgImage(image);

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      url: path,
      title: resolvedTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [ogImage],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: { index: false, follow: false },
          },
        }
      : {}),
  };
}

export function buildOrganizationJsonLd(settings: SiteSettings) {
  const siteUrl = getSiteUrl();
  const sameAs = [
    settings.instagram_url,
    settings.behance_url,
    settings.pinterest_url,
    settings.youtube_url,
  ]
    .map((u) => u.trim())
    .filter((u) => /^https?:\/\//i.test(u));

  const phoneDigits = settings.whatsapp_number.replace(/\D/g, "");
  const telephone = phoneDigits ? `+${phoneDigits}` : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${siteUrl}/#organization`,
        name: settings.brand_name || "Code & कला",
        alternateName: ["Code & Kala", "Code and Kala", "CodeAndKala"],
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/logo.png"),
        },
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        description:
          "Code & कला (Code & Kala) is a creative digital agency crafting bespoke digital invitation websites, custom business & portfolio websites, and brand identities.",
        email: settings.contact_email,
        ...(telephone ? { telephone } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mumbai",
          addressCountry: "IN",
        },
        areaServed: ["IN", "Worldwide"],
        priceRange: "$$",
        ...(sameAs.length > 0 ? { sameAs } : {}),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: settings.contact_email,
            ...(telephone ? { telephone } : {}),
            availableLanguage: ["English", "Hindi"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_NAME,
        alternateName: "Code & Kala",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
  serviceTypes,
}: {
  name: string;
  description: string;
  path: string;
  serviceTypes?: string[];
}) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: ["India", "Worldwide"],
    ...(serviceTypes && serviceTypes.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name,
            itemListElement: serviceTypes.map((type) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: type,
              },
            })),
          },
        }
      : {}),
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
