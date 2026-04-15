import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import AdvantagesSection from "@/components/advantages-section";
import ProjectsSection from "@/components/projects-section";
import ContactCta from "@/components/contact-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AdvantagesSection />
      <ProjectsSection />
      <ContactCta />
    </>
  );
}
