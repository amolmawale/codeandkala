import type { MetadataRoute } from "next";
import { getInvitationCategories } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const categories = await getInvitationCategories();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/website-development",
    "/digital-invitations",
    "/portfolio",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" || route === "/digital-invitations" ? 1 : 0.8,
  }));

  for (const cat of categories) {
    entries.push({
      url: `${baseUrl}/digital-invitations/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  return entries;
}
