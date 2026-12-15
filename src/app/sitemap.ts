import type { MetadataRoute } from "next";

import { SITE_URL } from "@/content/site";

const LAST_UPDATED = new Date("2026-12-15T10:41:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/demo`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/download`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/architecture`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/changelog`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.75 },
    { url: `${SITE_URL}/security`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/privacy`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];
}
