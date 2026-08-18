export type Service = {
  slug: string;
  title: string;
  /** Owner-approved manufacturer names. Naming a brand implies no affiliation, endorsement, or authorization. */
  brands: string[];
  /**
   * Owner-approved copy only. Five services have no approved description yet;
   * those entries omit this field. Never fill it with placeholder or invented text.
   */
  description?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "vacuflush",
    title: "VacuFlush Toilet Service",
    brands: ["Dometic"],
    description:
      "Vacuum loss, a weak or incomplete flush, a pump that keeps cycling, or odor working back into the cabin. Service covers the vacuum generator, pump, valves, seals, and lines.",
  },
  {
    slug: "macerator",
    title: "Macerator Toilet Service",
    brands: ["Tecma", "Master Flush"],
    description:
      "Macerator systems clog, run without pumping, or stop running altogether. Service covers the pump and motor, discharge lines, and the connections between them.",
  },
  {
    slug: "electrical",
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
    slug: "windlass",
    title: "Anchor Windlass",
    brands: ["Lewmar", "Maxwell"],
  },
  {
    slug: "sailboat",
    title: "Sailboat Maintenance",
    brands: [],
  },
  {
    slug: "upholstery",
    title: "Marine Upholstery",
    brands: [],
    description:
      "Cracked, faded, or torn seating and cushions. Repair and replacement using materials built for sun, water, and regular use.",
  },
];
