import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

/**
 * The service model, service area, and hours, stated plainly and nothing
 * else. Every value comes from config/business.ts — nothing is hardcoded.
 * The labels are UI scaffolding, not business claims.
 *
 * Deliberately no connecting prose, no map, no coverage illustration, and no
 * placeholder block. Do not add a travel radius, mileage, marina name,
 * neighborhood, suburb, county, response time, availability claim, emergency
 * service, weekend hours, or seasonal note. Coverage may not be implied
 * beyond the approved service area string.
 */
const FACTS = [
  { label: "Service", value: BUSINESS.serviceModel },
  { label: "Area covered", value: BUSINESS.serviceArea },
  { label: "Hours", value: BUSINESS.hours },
];

export default function ServiceAreaSection() {
  return (
    <section id="service-area" className="scroll-mt-20 bg-navy py-16 md:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Service Area
          </h2>

          {/*
            The section's single Chicago accent: one thin Chicago Blue rule,
            matching the header's border-chicago-blue/40 bottom border. No
            stars, flag band, waterfront illustration, map, photo, placeholder
            block, or animation belongs in this section.
          */}
          <div aria-hidden="true" className="mt-5 h-px w-24 bg-chicago-blue/40" />

          <dl className="mt-8 space-y-6">
            {FACTS.map(({ label, value }) => (
              <div key={label}>
                {/*
                  Muted by size and opacity rather than by a dim colour: the
                  steel token would measure only 2.89:1 against navy, well
                  under the 4.5:1 minimum.
                */}
                <dt className="font-sans text-sm font-semibold tracking-wide text-light-gray/70">
                  {label}
                </dt>
                <dd className="mt-1 font-sans text-xl leading-relaxed text-light-gray">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
