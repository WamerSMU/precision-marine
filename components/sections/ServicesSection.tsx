import type { ReactElement, ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { SERVICES, isPublished } from "@/config/services";

/**
 * Icon geometry, keyed by service slug. Paths only — every icon is rendered
 * through the single <svg> wrapper in ServiceIcon below, so stroke weight,
 * viewBox, cap style, and rendered size are identical across all eight by
 * construction rather than by convention.
 *
 * Subjects are deliberately generic. An icon must not imply a scope claim,
 * so electrical is an abstract lightning mark rather than a battery or a
 * pump, its scope being unconfirmed. None of these resemble a manufacturer's
 * logo or wordmark.
 *
 * A card now carries an icon and a title and nothing else, so the icon is
 * half of what the card shows. Section 9 requires every icon to be legible
 * and unambiguous at its rendered size, judged at that size rather than
 * enlarged — an icon that reads as a different object is worse than no icon.
 *
 * Hand-authored. Do not swap in an icon library — none is approved, and
 * Section 9 forbids adding a graphics dependency.
 */
const ICON_PATHS: Record<string, ReactElement> = {
  // Marine head: cistern, rim, bowl, pedestal.
  "vacuflush-toilet-service": (
    <>
      <rect x="4.5" y="3" width="6" height="6.5" rx="1" />
      <path d="M3.5 11.5h15" />
      <path d="M5.5 11.5c0 4 2.4 6.5 5.5 6.5s5.5-2.5 5.5-6.5" />
      <path d="M9 18v2.5" />
      <path d="M6.5 20.5h5" />
    </>
  ),
  // Pump housing, hub, three impeller blades, discharge stub.
  "macerator-toilet-service": (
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
  "marine-electrical": (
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
  "anchor-windlass": (
    <>
      <circle cx="12" cy="4.5" r="2" />
      <path d="M12 6.5v14.5" />
      <path d="M8 9.5h8" />
      <path d="M4.5 13.5v1.5c0 3.6 3.4 6 7.5 6s7.5-2.4 7.5-6v-1.5" />
    </>
  ),
  /*
    Sail rig: mast, mainsail aft, jib forward, deck line. Third attempt.
    A winch drum read as a stacked-disc icon and a horn cleat read as an
    unfamiliar shape; a sail is the one marine mark a general audience
    recognises instantly.

    This does not conflict with the hero rule forbidding a sailboat
    silhouette. That rule governs the hero artwork, where a sailboat would
    misrepresent the typical customer. Here the subject is the service
    itself, and Sailboat Maintenance is an approved service.
  */
  "sailboat-maintenance": (
    <>
      <path d="M12 2.5v16" />
      <path d="M12 5.5c3.2 3.2 5 7.7 5.3 13H12z" />
      <path d="M12 8c-2.1 2.9-3.4 6.6-3.7 10.5H12z" />
      <path d="M4.5 18.5h15" />
    </>
  ),
  // Padded seat back over a seat cushion, with a tufting seam. The single
  // rounded box first drafted here read as a cassette rather than seating.
  "marine-upholstery": (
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

/*
  One card appearance, shared by the link and the non-link. h-full makes each
  card fill its grid row, so every card is the same height — which costs
  nothing now that no card carries variable-length copy.
*/
const CARD =
  "flex h-full flex-col rounded-lg border border-light-gray bg-white p-5";

function CardBody({ slug, title }: { slug: string; title: string }) {
  return (
    <>
      <ServiceIcon slug={slug} />
      <h3 className="mt-4 font-serif text-xl text-navy">{title}</h3>
    </>
  );
}

/**
 * Eight uniform cards mapped from SERVICES — icon and title only. Brand names
 * and descriptions have moved to the service pages, where the search value
 * of that copy actually accrues.
 *
 * A card links to its detail page only when that service has an approved
 * description. The other five render as non-link cards: same size, same icon,
 * same title, but no href, no tab stop, and no hover or focus affordance.
 *
 * They must not advertise their own absence. No "coming soon", no disabled
 * styling, no tooltip explaining why nothing happens. A visitor sees eight
 * equivalent services; three of them currently offer somewhere further to go.
 * As each description is approved, that card becomes a link and its page is
 * published, with no other change to the card.
 */
export default function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white pt-10 pb-16 md:pt-12 md:pb-20"
    >
      <Container>
        <h2 className="font-serif text-3xl text-navy md:text-4xl">Services</h2>

        <ul className="mt-6 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const body = (
              <CardBody slug={service.slug} title={service.title} />
            ) as ReactNode;

            return (
              <li key={service.slug}>
                {isPublished(service) ? (
                  <Link
                    href={`/services/${service.slug}`}
                    className={`${CARD} transition-colors hover:border-navy hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chicago-blue`}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={CARD}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
