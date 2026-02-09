import { useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { GallerySection } from "@/components/sections/GallerySection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { SEOHead } from "@/components/seo/SEOHead";

const Index = () => {
  const [preSelectedService, setPreSelectedService] = useState<string | null>(null);

  const handleServiceSelect = useCallback((serviceId: string) => {
    setPreSelectedService(serviceId);
  }, []);

  const handlePlanSelect = useCallback((planId: string) => {
    setPreSelectedService(planId);
  }, []);

  return (
    <>
      <SEOHead />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection onSelectService={handleServiceSelect} />
        <PricingSection onSelectPlan={handlePlanSelect} />
        <BookingWizard preSelectedService={preSelectedService} />
        <GallerySection />
        <AboutSection />
        <TestimonialsSection />
        <LocationSection />
        <FAQSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Index;
