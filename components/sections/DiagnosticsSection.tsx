import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chicago-blue";

/**
 * Transcribed verbatim from "Provisional diagnostics copy — pending owner
 * review" in Section 3 of the master document.
 *
 * PROVISIONAL: the three example symptoms in the first paragraph were
 * written as plausible illustrations, not supplied by the owner, and must be
 * confirmed or replaced before launch. Do not add a symptom, tool,
 * credential, guarantee, turnaround time, or price here.
 *
 * Held as strings rather than JSX text so the apostrophe in the third
 * paragraph stays a plain character and the copy sits in one place.
 */
const PARAGRAPHS = [
  "Not every problem announces itself. An alarm with no obvious cause, rough running that comes and goes, overheating that only shows up under load — these take working through rather than guessing at.",
  "Precision Marine runs diagnostics on MerCruiser and Volvo Penta systems: work through the symptoms, test what can be tested, and narrow it down to an actual cause instead of a list of possibilities.",
  "Many repairs get handled directly. When a job calls for someone else, you'll hear that plainly rather than after the fact.",
];

export default function DiagnosticsSection() {
  return (
    <section id="diagnostics" className="scroll-mt-20 bg-navy py-16 md:py-20">
      <Container>
        {/*
          Positioning, not a card grid: a single prose column. The services
          section above already enumerates the work — this section explains
          the approach and must not restate it as cards.
        */}
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Diagnostics
          </h2>

          {PARAGRAPHS.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-5 font-sans text-lg leading-relaxed text-light-gray"
            >
              {paragraph}
            </p>
          ))}

          {/*
            Secondary action. Chicago Blue matching the header, never Chicago
            Red — that is reserved for the hero's primary call to action.
          */}
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phoneDisplay} — diagnostics section`}
            className={`mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-chicago-blue px-6 font-sans text-lg font-semibold text-navy-deep transition-colors hover:bg-white ${FOCUS_RING}`}
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </Container>
    </section>
  );
}
