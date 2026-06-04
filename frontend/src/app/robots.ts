import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const SITE_HOST = new URL(SITE_URL).host;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/sh", "/sh/exams", "/sh/policy", "/sh/tools"],
      disallow: ["/api", "/admin", "/login", "/register", "/examprep/settings"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_HOST,
  };
}
