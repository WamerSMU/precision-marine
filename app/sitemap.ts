import type { MetadataRoute } from "next";
import { BUSINESS } from "@/config/business";
import { SERVICES } from "@/config/services";

/**
 * Derived from SERVICES, never hardcoded, so the sitemap stays correct on its
 * own as services are added or removed. All eight services now carry full
 * page content, so all eight pages publish: nine URLs, the home page plus
 * eight service pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BUSINESS.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...SERVICES.map((service) => ({
      url: `${BUSINESS.url}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
