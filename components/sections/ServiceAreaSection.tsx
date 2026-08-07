import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

/**
 * The service model, service area, and hours, stated plainly and nothing
 * else. Every value comes from config/business.ts — nothing is hardcoded.
 *
 * Deliberately no connecting prose, no map, no coverage illustration, and no
 * placeholder block. Do not add a travel radius, mileage, marina name,
 * neighborhood, suburb, county, response time, availability claim, emergency
 * service, weekend hours, or seasonal note. Coverage may not be implied
 * beyond the approved service area string.
 */
const FACTS = [
  BUSINESS.serviceModel,
  BUSINESS.serviceArea,
  BUSINESS.hours,
];

export default function ServiceAreaSection() {
  return (
    <section id="service-area" className="scroll-mt-20 bg-navy py-16 md:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Service Area
          </h2>
          <ul className="mt-8 space-y-4">
            {FACTS.map((fact) => (
              <li
                key={fact}
                className="font-sans text-xl leading-relaxed text-light-gray"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
