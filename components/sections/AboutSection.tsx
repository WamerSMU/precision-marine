import Container from "@/components/ui/Container";
import { BUSINESS, OWNER_BIO } from "@/config/business";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-16 md:py-20">
      <Container>
        {/*
          Deliberately no photo, image placeholder, or reserved photo slot.
          An empty block on a section about a person reads as broken rather
          than pending. The Erik photo is recorded as outstanding in the
          Section 8 asset manifest, and adding it later is a deliberate
          layout change rather than a drop-in replacement.

          All copy comes from config/business.ts. Nothing here is hardcoded.
        */}
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">
            About {BUSINESS.name}
          </h2>
          <p className="mt-4 font-serif text-xl text-navy">{BUSINESS.owner}</p>
          {/* charcoal/75, not steel: steel on white measures only 4.63:1. */}
          <p className="mt-1 font-sans text-base text-charcoal/75">
            {BUSINESS.ownerRole}
          </p>
          <p className="mt-4 font-sans text-lg leading-relaxed text-charcoal">
            {OWNER_BIO}
          </p>
        </div>
      </Container>
    </section>
  );
}
