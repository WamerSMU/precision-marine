import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import { BUSINESS } from "@/config/business";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * LocalBusiness markup, built entirely from config/business.ts. Every value
 * below is an approved business fact; nothing is composed for this markup.
 *
 * Deliberately absent, and not to be added without owner approval:
 * openingHours (hours are withdrawn from approved content), address and
 * geo (no approved street address exists), aggregateRating and review (no
 * testimonials exist), priceRange (no pricing appears on this site), and
 * any award, certification, or founding date.
 *
 * Omitting address means this will not qualify for a LocalBusiness rich
 * result, which needs one. That is the correct trade: inventing an address
 * to earn a rich result would be fabricating a business fact.
 */
const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.name,
  url: BUSINESS.url,
  telephone: BUSINESS.phoneHref.replace("tel:", ""),
  email: BUSINESS.email,
  areaServed: BUSINESS.serviceArea,
};

export default function Home() {
  return (
    <>
      {/*
        Escaping "<" keeps a stray "</script>" in any future config value from
        closing this block early. The data is our own, but the guard costs
        nothing and outlives the assumption.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LOCAL_BUSINESS).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main id="home" className="flex flex-1 scroll-mt-20 flex-col">
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
