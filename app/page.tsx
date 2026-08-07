import Header from "@/components/layout/Header";
import DiagnosticsSection from "@/components/sections/DiagnosticsSection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";

export default function Home() {
  return (
    <>
      <Header />
      <main id="home" className="flex flex-1 scroll-mt-20 flex-col">
        <HeroSection />
        <ServicesSection />
        <DiagnosticsSection />
      </main>
    </>
  );
}
