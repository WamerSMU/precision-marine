export type Service = {
  slug: string;
  title: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    slug: "vacuflush",
    title: "VacuFlush Toilet Service",
    description:
      "Vacuum loss, a weak or incomplete flush, a pump that keeps cycling, or odor working back into the cabin. Service covers the vacuum generator, pump, valves, seals, and lines.",
  },
  {
    slug: "macerator",
    title: "Macerator Toilet Service",
    description:
      "Macerator systems clog, run without pumping, or stop running altogether. Service covers the pump and motor, discharge lines, and the connections between them.",
  },
  {
    slug: "bilge-pumps",
    title: "Bilge Pumps",
    description:
      "Bilge pumps tend to fail without announcing it. Service covers testing and replacement, float switch problems, wiring faults, and blocked or leaking discharge lines.",
  },
  {
    slug: "electrical",
    title: "Minor Marine Electrical",
    description:
      "Routine electrical maintenance and the faults that come with it: corroded terminals and connections, batteries and charging systems, navigation and cabin lighting, blown fuses and tripped breakers, failed switches, and accessory circuits that work intermittently or not at all.",
  },
  {
    slug: "mercruiser",
    title: "MerCruiser Diagnostics",
    description:
      "Rough running, hard starting, overheating, or an alarm no one has traced yet. Precision Marine diagnoses MerCruiser systems and handles many repairs directly, and will tell you plainly when a job calls for someone else.",
  },
  {
    slug: "volvo-penta",
    title: "Volvo Penta Diagnostics",
    description:
      "The same approach for Volvo Penta systems: work through the symptoms, test what's testable, and take on the repair when it's within scope.",
  },
  {
    slug: "upholstery",
    title: "Marine Upholstery",
    description:
      "Cracked, faded, or torn seating and cushions. Repair and replacement using materials built for sun, water, and regular use.",
  },
];
