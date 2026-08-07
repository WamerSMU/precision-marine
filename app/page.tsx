import Image from "next/image";
import Header from "@/components/layout/Header";
import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

export default function Home() {
  return (
    <>
      <Header />
      <main id="home" className="flex flex-1 items-center py-16">
        <Container>
          <Image
            src="/brand/precision-marine-logo-navy.png"
            alt={`${BUSINESS.name} logo: a compass rose above the company name`}
            width={1200}
            height={1430}
            className="h-auto w-40"
            priority
          />
          <h1 className="mt-8 text-3xl text-navy">{BUSINESS.name}</h1>
          <p className="mt-4 max-w-prose text-steel">
            Global foundation and header only. The hero, services, diagnostics,
            about, service area, contact, and footer sections are built in later
            phases.
          </p>
        </Container>
      </main>
    </>
  );
}
