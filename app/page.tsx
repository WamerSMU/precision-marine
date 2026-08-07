import Image from "next/image";
import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

export default function Home() {
  return (
    <main className="flex flex-1 items-center py-16">
      <Container>
        <Image
          src="/brand/precision-marine-logo-navy.svg"
          alt={`${BUSINESS.name} logo: a compass rose above the company name`}
          width={2349}
          height={2799}
          className="h-auto w-40"
          priority
        />
        <h1 className="mt-8 text-3xl text-navy">{BUSINESS.name}</h1>
        <p className="mt-4 max-w-prose text-steel">
          Global foundation only. The header, hero, services, diagnostics,
          about, service area, contact, and footer sections are built in later
          phases.
        </p>
      </Container>
    </main>
  );
}
