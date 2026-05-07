import { Footer } from "@/components/layout/Footer";
import { StickyBookingBar } from "@/components/layout/StickyBookingBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { SuitesSection } from "@/components/sections/SuitesSection";
import { DiningSection } from "@/components/sections/DiningSection";
import { DetailsSection } from "@/components/sections/DetailsSection";
import { SpaSection } from "@/components/sections/SpaSection";
import { OffersSection } from "@/components/sections/OffersSection";
import { WeddingsSection } from "@/components/sections/WeddingsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FlippingCard } from "@/components/ui/FlippingCard";

export default function Home() {
  return (
    <main className="relative bg-[var(--color-offwhite)]">
      
      <div className="relative">
        <HeroSection />
        <IntroSection />
        
        {/* Flipping card: scrolls down from Hero, flips like a turning page, lands in Intro with a new image */}
        <FlippingCard
          frontImage="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80"
          backImage="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80"
          frontAlt="Hotel Suite"
          backAlt="Hotel Lobby"
        />
      </div>

      <SuitesSection />
      <DiningSection />
      <DetailsSection />
      <SpaSection />
      <OffersSection />
      <WeddingsSection />
      <FAQSection />
      <ContactSection />

      <Footer />
      <StickyBookingBar />
    </main>
  );
}
