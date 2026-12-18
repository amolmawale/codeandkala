import type { MetadataRoute } from "next";
import { getInvitationCategories } from "@/lib/db";
import { DEMO_SLUGS } from "@/lib/demos";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

function parseDate(raw?: string): Date {
  if (!raw) return new Date();
  const parsed = new Date(raw.includes("T") ? raw : `${raw.replace(" ", "T")}Z`);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const categories = await getInvitationCategories();
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/digital-invitations", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    {
      path: "/services/website-development",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { path: "/portfolio", changeFrequency: "weekly", priority: 0.85 },
    { path: "/about", changeFrequency: "monthly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const cat of categories) {
    entries.push({
      url: `${baseUrl}/digital-invitations/${cat.slug}`,
      lastModified: parseDate(cat.updated_at || cat.created_at),
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  for (const slug of DEMO_SLUGS) {
    entries.push({
      url: `${baseUrl}/demo/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
