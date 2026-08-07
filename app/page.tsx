import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import DiagnosticsSection from "@/components/sections/DiagnosticsSection";
import HeroSection from "@/components/sections/HeroSection";
import ServiceAreaSection from "@/components/sections/ServiceAreaSection";
import ServicesSection from "@/components/sections/ServicesSection";

export default function Home() {
  return (
    <>
      <Header />
      <main id="home" className="flex flex-1 scroll-mt-20 flex-col">
        <HeroSection />
        <ServicesSection />
        <DiagnosticsSection />
        <AboutSection />
        <ServiceAreaSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
