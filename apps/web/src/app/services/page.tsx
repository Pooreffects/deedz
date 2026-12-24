import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/home/ContactSection';
import { EngagementSection } from '@/components/sections/services/EngagementSection';
import { HowItWorksSection } from '@/components/sections/services/HowItWorksSection';
import { OfferAiSection } from '@/components/sections/services/OfferAiSection';
import { OfferBuildSection } from '@/components/sections/services/OfferBuildSection';
import { OfferImproveSection } from '@/components/sections/services/OfferImproveSection';
import { ServicesHero } from '@/components/sections/services/ServicesHero';

export const metadata: Metadata = {
  title: 'Services — DEEDZ',
  description:
    'Build new products, improve existing ones, or integrate practical AI with Mohamed Benabdellah (DEEDZ) — delivered against clear specifications and verified at every step.',
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <OfferBuildSection />
      <OfferImproveSection />
      <OfferAiSection />
      <HowItWorksSection />
      <EngagementSection />
      <ContactSection />
    </>
  );
}
