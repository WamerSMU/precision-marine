import type { MetadataRoute } from "next";
import { BUSINESS } from "@/config/business";

/**
 * Crawling is permitted everywhere. There is nothing on this site to hide
 * from a crawler: the pages that must not be indexed are the ones that do
 * not exist yet, and they are absent rather than disallowed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BUSINESS.url}/sitemap.xml`,
  };
}
