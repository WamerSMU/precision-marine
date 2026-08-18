import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chicago-blue";

/**
 * The consolidated contact section. Per Section 11 as amended, this is the
 * single place carrying phone, email, service area, and the mobile and
 * dockside service model — the standalone service-area section it absorbed
 * no longer exists. Every value comes from config/business.ts.
 *
 * No hours. Hours are withdrawn from approved content and must not be
 * reintroduced here or anywhere else without owner approval.
 *
 * Deliberately no contact form, input, or newsletter signup: a form would
 * need a backend, validation, spam handling, and a submission destination,
 * none of which are approved. Deliberately no map, address, or physical
 * location either — Precision Marine is a mobile service with no approved
 * street address.
 *
 * The phone action is prominent but navy, not Chicago Red. Red is reserved
 * for the hero's primary call to action and the flag stars.
 *
 * Do not add a response time, availability promise, callback guarantee, an
 * after-hours note, a travel radius, a mileage figure, a marina name, or a
 * seasonal note. Nothing here may imply when a message will be answered or
 * extend coverage beyond the approved service area.
 */
export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-white py-16 md:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">Contact</h2>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start">
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Call ${BUSINESS.phoneDisplay}, contact section`}
              className={`inline-flex min-h-12 items-center justify-center rounded-full bg-navy px-6 font-sans text-lg font-semibold text-white transition-colors hover:bg-navy-deep ${FOCUS_RING}`}
            >
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.emailHref}
              className={`inline-flex min-h-12 max-w-full items-center justify-center rounded-full border-2 border-navy px-5 font-sans text-base font-semibold break-words text-navy transition-colors hover:bg-mist ${FOCUS_RING}`}
            >
              {BUSINESS.email}
            </a>
          </div>

          {/* Labels carried over from the absorbed service-area section. */}
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              {/* charcoal/75, not steel: steel on white measures only 4.63:1. */}
              <dt className="font-sans text-sm font-semibold tracking-wide text-charcoal/75">
                Service
              </dt>
              <dd className="mt-1 font-sans text-xl leading-relaxed text-charcoal">
                {BUSINESS.serviceModel}
              </dd>
            </div>
            <div>
              <dt className="font-sans text-sm font-semibold tracking-wide text-charcoal/75">
                Area covered
              </dt>
              <dd className="mt-1 font-sans text-xl leading-relaxed text-charcoal">
                {BUSINESS.serviceArea}
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
