import type { MetadataRoute } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/buscador/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/guias/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "daily", priority: 0.85 },
    { url: `${SITE_URL}/sobre-nosotros/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.6 },
    ...CLUSTERS.map((c) => ({
      url: `${SITE_URL}/${c.id}/`,
      lastModified: LAUNCH_DATE_ISO,
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
  ];

  const publishedArticles: MetadataRoute.Sitemap = getPublishedArticleIndex().map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: a.updatedAt,
    changeFrequency: "monthly" as const,
    priority: a.type === "transactional" ? 0.8 : 0.7,
  }));

  return [...staticUrls, ...publishedArticles];
}
