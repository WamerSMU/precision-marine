import type { ReactElement } from "react";
import Container from "@/components/ui/Container";
import { SERVICES } from "@/config/services";

/**
 * Icon geometry, keyed by service slug. Paths only — every icon is rendered
 * through the single <svg> wrapper in ServiceIcon below, so stroke weight,
 * viewBox, cap style, and rendered size are identical across all eight by
 * construction rather than by convention.
 *
 * Subjects are deliberately generic. An icon must not imply a scope claim,
 * so electrical is an abstract circuit rather than a battery or a pump
 * (its scope is unconfirmed), and sailboat is a winch drum rather than a
 * boat. None of these resemble a manufacturer's logo or wordmark.
 *
 * Hand-authored. Do not swap in an icon library — none is approved, and
 * Section 9 forbids adding a graphics dependency.
 */
const ICON_PATHS: Record<string, ReactElement> = {
  // Marine head: cistern, rim, bowl, pedestal.
  vacuflush: (
    <>
      <rect x="4.5" y="3" width="6" height="6.5" rx="1" />
      <path d="M3.5 11.5h15" />
      <path d="M5.5 11.5c0 4 2.4 6.5 5.5 6.5s5.5-2.5 5.5-6.5" />
      <path d="M9 18v2.5" />
      <path d="M6.5 20.5h5" />
    </>
  ),
  // Pump housing, hub, three impeller blades, discharge stub.
  macerator: (
    <>
      <circle cx="10.5" cy="12" r="6.5" />
      <circle cx="10.5" cy="12" r="1.75" />
      <path d="M10.5 5.5v3" />
      <path d="M15.9 15.1l-2.6-1.5" />
      <path d="M5.1 15.1l2.6-1.5" />
      <path d="M17 10h3.5v4H17" />
    </>
  ),
  // Lightning mark. Deliberately not a battery and not a pump: the scope of
  // Marine Electrical is unconfirmed, so the icon stays abstract.
  electrical: (
    <>
      <path d="M13.5 3 5.5 13.5h5.5l-1 7.5 8-11h-5.5z" />
    </>
  ),
  // Gauge face: needle and three ticks.
  "engine-diagnostics": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 12l4.2-3.4" />
      <path d="M12 3.5v1.8" />
      <path d="M5.99 5.99l1.27 1.27" />
      <path d="M18.01 5.99l-1.27 1.27" />
    </>
  ),
  // Enclosure on feet carrying an alternating-current power mark. The wave
  // rather than a bolt, so it stays distinct from the electrical icon.
  generators: (
    <>
      <rect x="2.5" y="6" width="19" height="11" rx="2" />
      <path d="M6.5 12.5c1.2-3 2.9-3 4 0s2.8 3 4 0" />
      <path d="M6.5 17v2.5" />
      <path d="M17.5 17v2.5" />
    </>
  ),
  // Anchor: ring, shank, stock, arms.
  windlass: (
    <>
      <circle cx="12" cy="4.5" r="2" />
      <path d="M12 6.5v14.5" />
      <path d="M8 9.5h8" />
      <path d="M4.5 13.5v1.5c0 3.6 3.4 6 7.5 6s7.5-2.4 7.5-6v-1.5" />
    </>
  ),
  // Horn cleat: deck hardware. Deliberately not a sailboat, and not the
  // winch drum first drafted here, which read as a stacked-disc icon.
  sailboat: (
    <>
      <path d="M3 7.5c1.6.4 2.6 1.4 3 3h12c.4-1.6 1.4-2.6 3-3" />
      <rect x="9.5" y="10.5" width="5" height="4" rx="1" />
      <path d="M5.5 16.5h13" />
    </>
  ),
  // Padded seat back over a seat cushion, with a tufting seam. The single
  // rounded box first drafted here read as a cassette rather than seating.
  upholstery: (
    <>
      <rect x="5.5" y="3" width="13" height="7" rx="2" />
      <path d="M12 3v7" />
      <rect x="3" y="11" width="18" height="6" rx="2" />
      <path d="M6 17v3" />
      <path d="M18 17v3" />
    </>
  ),
};

/**
 * Decorative by design: aria-hidden, no title, no role. The service heading
 * beside it carries the meaning, so nothing is lost when the icon is not
 * rendered — which is what an unrecognised slug does, rather than leaving an
 * empty box in the card.
 */
function ServiceIcon({ slug }: { slug: string }) {
  const paths = ICON_PATHS[slug];
  if (!paths) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7 shrink-0 text-navy"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths}
    </svg>
  );
}

/**
 * Eight cards mapped from SERVICES — nothing about a service is hardcoded
 * here beyond its icon geometry.
 *
 * Only three services carry an owner-approved description; the other five
 * render no description element at all. That is deliberate. Those cards are
 * shorter than their neighbours and the grid rows are uneven as a result.
 * Do not pad them, reserve space for them, or write placeholder copy —
 * Section 3 forbids inventing descriptions, and an empty paragraph reads as
 * broken rather than pending.
 *
 * Brand names are plain comma-separated text. They must never be styled as
 * badges, pills, or chips, and no word implying authorisation, certification,
 * or dealer status may appear beside them.
 */
export default function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white pt-10 pb-16 md:pt-12 md:pb-20"
    >
      <Container>
        <h2 className="font-serif text-3xl text-navy md:text-4xl">Services</h2>

        {/*
          items-start, not the grid default of stretch. Without it a short
          card is pulled to the height of the tallest card in its row, and
          the five cards without descriptions render as tall empty boxes —
          which reads as broken content rather than as a card that is simply
          shorter. Uneven row heights are the intended outcome here.
        */}
        <ul className="mt-6 grid grid-cols-1 items-start gap-6 md:mt-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li
              key={service.slug}
              className="flex flex-col rounded-lg border border-light-gray bg-white p-5"
            >
              <ServiceIcon slug={service.slug} />
              <h3 className="mt-4 font-serif text-xl text-navy">
                {service.title}
              </h3>
              {service.brands.length > 0 && (
                /* charcoal/75, not steel: steel on white measures only 4.63:1. */
                <p className="mt-1 font-sans text-sm text-charcoal/75">
                  {service.brands.join(", ")}
                </p>
              )}
              {service.description && (
                <p className="mt-3 font-sans text-base leading-relaxed text-charcoal">
                  {service.description}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
