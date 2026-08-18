import type { MetadataRoute } from "next";
import { BUSINESS } from "@/config/business";
import { PUBLISHED_SERVICES } from "@/config/services";

/**
 * Derived from PUBLISHED_SERVICES, never hardcoded, so the sitemap stays
 * correct on its own as the owner approves descriptions. A service withheld
 * under the thin content rule has no page, and must not be listed here
 * either — listing a 404 is worse than listing nothing.
 *
 * Four URLs today: the home page plus three service pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BUSINESS.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PUBLISHED_SERVICES.map((service) => ({
      url: `${BUSINESS.url}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
