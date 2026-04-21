import type { MetadataRoute } from "next";

import { INDUSTRY_SLUGS } from "@/lib/pseo/types";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: new URL("/", base).toString(),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: new URL("/hooks", base).toString(),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRY_SLUGS.map((slug) => ({
    url: new URL(`/hooks/${slug}`, base).toString(),
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...industryRoutes];
}
