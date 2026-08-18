import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chicago-blue";

/**
 * The six-pointed Chicago flag star: a hexagram formed by two overlapping
 * equilateral triangles. Outer radius 50, inner radius 50 / sqrt(3) = 28.87,
 * which is what makes the outline a true Star of David rather than a
 * six-lobed rosette. Not a five-pointed star and not the compass rose.
 */
function ChicagoStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <polygon
        fill="var(--color-chicago-red)"
        points="50,0 64.43,25 93.3,25 78.87,50 93.3,75 64.43,75 50,100 35.57,75 6.7,75 21.13,50 6.7,25 35.57,25"
      />
    </svg>
  );
}

/**
 * Cabin cruiser flying a Chicago flag from a short mast. Deliberately not a
 * sailboat — the mast carries a flag, not a sail — because powerboat systems
 * are the majority of Precision Marine's work. Sailboat maintenance is an
 * approved service, so this is an art-direction choice, not a scope claim.
 *
 * Path order is significant: the mast and its flag are drawn first so the
 * hull and cabin paint over them. Fills are literal values because this is
 * artwork rather than themed UI.
 *
 * The hull bottom sits at y=78 in a viewBox spanning y=-26 to y=92, so
 * 11.86% of the rendered height is empty space beneath the hull. The
 * negative margin on the wrapper below accounts for that before adding the
 * intended overlap into the waterline stripe.
 */
function Powerboat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -26 260 118" aria-hidden="true" className={className}>
      <path d="M118 22 L118 -24 L121.5 -24 L121.5 22 Z" fill="#ffffff" />
      <path d="M77 -24 L118 -24 L118 4 L77 4 Z" fill="#ffffff" />
      <path d="M77 -19.3 L118 -19.3 L118 -14.7 L77 -14.7 Z" fill="#41B6E6" />
      <path d="M77 -5.3 L118 -5.3 L118 -0.7 L77 -0.7 Z" fill="#41B6E6" />
      <path
        d="M85.4 -13.5 L87.9 -9.2 L82.9 -9.2 Z M85.4 -6.5 L82.9 -10.8 L87.9 -10.8 Z"
        fill="#D22630"
      />
      <path
        d="M93.8 -13.5 L96.3 -9.2 L91.3 -9.2 Z M93.8 -6.5 L91.3 -10.8 L96.3 -10.8 Z"
        fill="#D22630"
      />
      <path
        d="M102.2 -13.5 L104.7 -9.2 L99.7 -9.2 Z M102.2 -6.5 L99.7 -10.8 L104.7 -10.8 Z"
        fill="#D22630"
      />
      <path
        d="M110.6 -13.5 L113.1 -9.2 L108.1 -9.2 Z M110.6 -6.5 L108.1 -10.8 L113.1 -10.8 Z"
        fill="#D22630"
      />
      <path d="M14 56 L238 38 L246 60 L226 78 L30 78 Z" fill="#ffffff" />
      <path d="M88 50 L100 22 L156 22 L180 43 Z" fill="#ffffff" />
      <path d="M106 29 L126 29 L126 41 L106 41 Z" fill="#0B2F59" />
      <path d="M133 29 L152 29 L152 41 L136 41 Z" fill="#0B2F59" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="scroll-mt-20 bg-navy">
      <Container>
        {/*
          Bottom padding is sized to clear the boat, which is absolutely
          positioned above the flag band and reaches up into this space.
        */}
        <div className="pt-8 pb-14 md:pt-10 md:pb-16 lg:pt-12 lg:pb-20">
          <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
            Mobile marine service in Chicago
          </h1>
          <p className="mt-4 font-sans text-lg text-light-gray md:text-xl">
            {BUSINESS.serviceArea}
          </p>
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phoneDisplay}, page introduction`}
            className={`mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-chicago-red px-6 font-sans text-lg font-semibold text-white transition-colors hover:bg-white hover:text-chicago-red ${FOCUS_RING}`}
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </Container>

      {/*
        Chicago flag band. Anatomy, top to bottom:
          1. Chicago Blue stripe  (this is the waterline)
          2. white field holding the four six-pointed stars in Chicago Red
          3. Chicago Blue stripe

        The boat is absolutely positioned above the band and pulled back down
        by a negative margin so the hull sits *inside* the upper stripe. The
        stripes carry `relative z-10` and the boat `z-0`, so the stripe paints
        over the hull and the motion reads against a fixed waterline.

        Boat width / derived height / bob amplitude / static hull overlap:
          <768px   w-[120px]  h 54.5px   5px bob   ~9.4px overlap  (mb -16px)
          >=768px  w-[150px]  h 68.1px   6px bob   ~9.9px overlap  (mb -18px)
          >=1024px w-[190px]  h 86.2px   8px bob  ~12.8px overlap  (mb -23px)
        Static overlap always exceeds the bob amplitude, so the hull stays
        tucked into the stripe at the top of every cycle. 11.86% of the
        rendered height is empty space below the hull, which the negative
        margin absorbs before adding the overlap above.
      */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-full z-0 -mb-[16px] flex justify-center md:-mb-[18px] lg:-mb-[23px]"
        >
          <Powerboat className="boat-bob w-[120px] [--boat-bob-y:5px] md:w-[150px] md:[--boat-bob-y:6px] lg:w-[190px] lg:[--boat-bob-y:8px]" />
        </div>

        <div className="relative z-10 h-3 bg-chicago-blue md:h-4" />
        <div className="relative z-10 flex items-center justify-center gap-8 bg-white py-2 sm:gap-12 md:gap-16 md:py-3 lg:gap-20 lg:py-4">
          <ChicagoStar className="h-6 w-6 md:h-8 md:w-8 lg:h-9 lg:w-9" />
          <ChicagoStar className="h-6 w-6 md:h-8 md:w-8 lg:h-9 lg:w-9" />
          <ChicagoStar className="h-6 w-6 md:h-8 md:w-8 lg:h-9 lg:w-9" />
          <ChicagoStar className="h-6 w-6 md:h-8 md:w-8 lg:h-9 lg:w-9" />
        </div>
        <div className="relative z-10 h-3 bg-chicago-blue md:h-4" />
      </div>
    </section>
  );
}
