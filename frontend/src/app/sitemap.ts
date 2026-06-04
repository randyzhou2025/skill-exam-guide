import type { MetadataRoute } from "next";
import { getAllExamSlugs, siteData } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedAt = new Date(siteData.site.updatedAt);
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/sh"),
      lastModified: updatedAt,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/sh/policy"),
      lastModified: updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/sh/tools/subsidy-calculator"),
      lastModified: updatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const examRoutes: MetadataRoute.Sitemap = getAllExamSlugs().map((slug) => ({
    url: absoluteUrl(`/sh/exams/${slug}`),
    lastModified: updatedAt,
    changeFrequency: "weekly",
    priority: slug === "ai-trainer" ? 0.95 : 0.85,
  }));

  return [...staticRoutes, ...examRoutes];
}
