import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { DynamicMarquee } from "@/components/marquee";
import { SoftwareTools } from "@/components/software-tools";
import { PortfolioStack } from "@/components/portfolio-stack";
import { ResumeSection } from "@/components/resume-section";
import { ServicePills } from "@/components/service-pills";
import { PricingSection } from "@/components/pricing-section";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";

import { TestimonialsSection } from "@/components/testimonials";
import { FaqSection } from "@/components/faq-section";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-accent selection:text-black">
      <Navbar />
      <HeroSection />
      <DynamicMarquee />
      <SoftwareTools />
      <ResumeSection />
      <PortfolioStack />
      <ServicePills />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
