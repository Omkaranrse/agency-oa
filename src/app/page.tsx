import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PrinciplesSection } from "@/components/sections/PrinciplesSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <SelectedWorkSection />
      <ServicesSection />
      <ProcessSection />
      <PrinciplesSection />
      <ContactCtaSection />
    </>
  );
}
