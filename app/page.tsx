import Image from "next/image";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

export default function Home() {
  return (
    <>
      <Header />
      <main id="home" className="flex flex-1 scroll-mt-20 flex-col">
        <HeroSection />

        {/*
          Placeholder. The section directly below the hero must stay white or
          near-white so it does not fight the white field of the flag band.
        */}
        <section className="scroll-mt-20 bg-white py-16">
          <Container>
            <Image
              src="/brand/precision-marine-logo-navy.png"
              alt={`${BUSINESS.name} logo: a compass rose above the company name`}
              width={1200}
              height={1430}
              className="h-auto w-40"
            />
            <h2 className="mt-8 text-3xl text-navy">{BUSINESS.name}</h2>
            <p className="mt-4 max-w-prose text-steel">
              Global foundation, header, and hero only. The services,
              diagnostics, about, service area, contact, and footer sections are
              built in later phases.
            </p>
          </Container>
        </section>
      </main>
    </>
  );
}
