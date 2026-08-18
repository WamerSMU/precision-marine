export type Service = {
  /**
   * Drives routing: the `[slug]` segment of `/services/[slug]`, so it is a
   * published URL rather than an internal key. Slugs match the full service
   * name and are approved in Section 11. Do not change one after its page is
   * indexed — that costs a redirect and ranking.
   */
  slug: string;
  title: string;
  /** Owner-approved manufacturer names. Naming a brand implies no affiliation, endorsement, or authorization. */
  brands: string[];
  /**
   * Owner-approved copy only. Five services have no approved description yet;
   * those entries omit this field. Never fill it with placeholder or invented text.
   *
   * Its presence is load-bearing: it decides whether a detail page is
   * published and whether the home page card is a link. An empty string is
   * not an acceptable stand-in for an absent description.
   */
  description?: string;
};

/** A service whose description is approved, so its page may be published. */
export type PublishedService = Service & { description: string };

export const SERVICES: Service[] = [
  {
    slug: "vacuflush-toilet-service",
    title: "VacuFlush Toilet Service",
    brands: ["Dometic"],
    description:
      "Vacuum loss, a weak or incomplete flush, a pump that keeps cycling, or odor working back into the cabin. Service covers the vacuum generator, pump, valves, seals, and lines.",
  },
  {
    slug: "macerator-toilet-service",
    title: "Macerator Toilet Service",
    brands: ["Tecma", "Master Flush"],
    description:
      "Macerator systems clog, run without pumping, or stop running altogether. Service covers the pump and motor, discharge lines, and the connections between them.",
  },
  {
    slug: "marine-electrical",
    title: "Marine Electrical",
    brands: [],
  },
  {
    slug: "engine-diagnostics",
    title: "Engine Diagnostics",
    brands: ["MerCruiser", "Volvo Penta", "Yanmar"],
  },
  {
    slug: "generators",
    title: "Generators",
    brands: ["Kohler", "Westerbeke"],
  },
  {
    slug: "anchor-windlass",
    title: "Anchor Windlass",
    brands: ["Lewmar", "Maxwell"],
  },
  {
    slug: "sailboat-maintenance",
    title: "Sailboat Maintenance",
    brands: [],
  },
  {
    slug: "marine-upholstery",
    title: "Marine Upholstery",
    brands: [],
    description:
      "Cracked, faded, or torn seating and cushions. Repair and replacement using materials built for sun, water, and regular use.",
  },
];

/**
 * The thin content rule in Section 11: a service page is published only once
 * the owner has approved a real description. Everything downstream — the
 * static params, the sitemap, and whether a home page card is a link — reads
 * from this single predicate, so adding a description is the only change
 * needed to publish a service.
 */
export function isPublished(service: Service): service is PublishedService {
  return typeof service.description === "string" && service.description.length > 0;
}

export const PUBLISHED_SERVICES: PublishedService[] = SERVICES.filter(isPublished);

export function findPublishedService(
  slug: string,
): PublishedService | undefined {
  return PUBLISHED_SERVICES.find((service) => service.slug === slug);
}
