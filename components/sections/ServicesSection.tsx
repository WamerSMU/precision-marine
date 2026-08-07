import Container from "@/components/ui/Container";
import { SERVICES } from "@/config/services";

/**
 * Standing in for a service photo that does not exist yet.
 *
 * The 4:3 ratio is reserved with CSS `aspect-ratio`, so the card's height is
 * settled before paint and swapping in a real photo cannot shift the layout.
 * The wrapper is already `relative`, so a future `<Image fill />` drops
 * straight in: replace the contents, leave the wrapper alone.
 *
 * Deliberately no `alt` text anywhere — there is no photograph to describe.
 * The glyph is decorative and hidden from assistive tech; the visible label
 * is what communicates the empty state.
 */
function PhotoPlaceholder() {
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-light-gray">
      <svg
        aria-hidden="true"
        viewBox="0 0 48 36"
        className="h-8 w-8 text-steel"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="42" height="30" rx="3" />
        <circle cx="15" cy="13" r="4" />
        <path d="M9 30 L20 19 L28 27 L34 22 L42 30" />
      </svg>
      <span className="text-xs font-medium tracking-wide text-navy">
        Photo to come
      </span>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white pt-10 pb-16 md:pt-12 md:pb-20"
    >
      <Container>
        <h2 className="font-serif text-3xl text-navy md:text-4xl">Services</h2>

        {/*
          Seven cards mapped from SERVICES. In the three-column layout the
          seventh sits alone on the final row and is left aligned by default
          grid flow — deliberately not centred or stretched.
        */}
        <ul className="mt-6 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li
              key={service.slug}
              className="flex flex-col overflow-hidden rounded-lg border border-light-gray bg-white"
            >
              <PhotoPlaceholder />
              <div className="flex flex-col p-5">
                <h3 className="font-serif text-xl text-navy">{service.title}</h3>
                <p className="mt-3 font-sans text-base leading-relaxed text-charcoal">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
