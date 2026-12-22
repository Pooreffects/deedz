import { CapabilitiesSection } from '@/components/sections/home/CapabilitiesSection';
import { ContactSection } from '@/components/sections/home/ContactSection';
import { FounderSection } from '@/components/sections/home/FounderSection';
import { ProcessSection } from '@/components/sections/home/ProcessSection';
import { ProofSection } from '@/components/sections/home/ProofSection';
import { ServicesIntroSection } from '@/components/sections/home/ServicesIntroSection';
import { HeroSection } from '@/components/sections/hero';

export default function Home() {
  return (
    <>
      <HeroSection />
      <CapabilitiesSection />
      <ProcessSection />
      <ProofSection />
      <ServicesIntroSection />
      <FounderSection />
      <ContactSection />
    </>
  );
}
