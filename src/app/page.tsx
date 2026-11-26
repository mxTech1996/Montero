import { HeroSection } from "@/components/home/hero-section";
import { IntroSection } from "@/components/home/intro-section";
import { AboutUsSection } from "@/components/home/about-us-section";
import { WhyChooseUsSection } from "@/components/home/why-choose-us-section";
import { BenefitsSection } from "@/components/home/benefits-section";
import { ServicesSection } from "@/components/home/services-section";
import { ProductsSection } from "@/components/home/products-section";
import { AdditionalsSection } from "@/components/home/additionals-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { ContactSection } from "@/components/home/contact-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <AboutUsSection />
      <WhyChooseUsSection />
      <BenefitsSection />
      <ServicesSection />
      <ProductsSection />
      <AdditionalsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
