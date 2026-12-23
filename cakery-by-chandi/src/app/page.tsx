import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ContactSection } from "@/components/sections/ContactSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MeetRuvaniSection } from "@/components/sections/MeetRuvaniSection";
import { OfferingsSection } from "@/components/sections/OfferingsSection";
import { SeasonalSpotlightSection } from "@/components/sections/SeasonalSpotlightSection";
import { WeddingShowcaseSection } from "@/components/sections/WeddingShowcaseSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <HeroSection />
        <SeasonalSpotlightSection />
        <OfferingsSection />
        <WeddingShowcaseSection />
        <MeetRuvaniSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
