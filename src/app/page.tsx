import HeroSection from "@/components/home/HeroSection";
import MeaningSection from "@/components/home/MeaningSection";
import TrustedBySection from "@/components/home/TrustedBySection";
import ServicesSection from "@/components/home/ServicesSection";
import TrustBar from "@/components/home/TrustBar";
import WhyUsSection from "@/components/home/WhyUsSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FreeAuditSection from "@/components/home/FreeAuditSection";
import HomeContact from "@/components/home/HomeContact";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MeaningSection />
      <TrustBar />
      <TrustedBySection />
      <ServicesSection />
      <WhyUsSection />
      <PortfolioSection />
      <ProcessSection />
      <TestimonialsSection />
      <FreeAuditSection />
      <HomeContact />
    </>
  );
}
