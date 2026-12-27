import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  // Crawling stays allowed: a crawler has to open the page to see the noindex header set in next.config.ts.
  if (!isIndexable) return { rules: { userAgent: "*", allow: "/", disallow: "/api/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
