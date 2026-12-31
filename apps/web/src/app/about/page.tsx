import type { Metadata } from 'next';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { ExperienceSection } from '@/components/sections/about/ExperienceSection';
import { ThinkingSection } from '@/components/sections/about/ThinkingSection';
import { CreatureExperience } from '@/components/sections/about/CreatureExperience';
import { InterestsSection } from '@/components/sections/about/InterestsSection';
import { ExploringSection } from '@/components/sections/about/ExploringSection';
import { ContactSection } from '@/components/sections/home/ContactSection';

export const metadata: Metadata = {
  title: 'About | DEEDZ',
  description:
    'Mohamed Benabdellah is a Full-stack Product Engineer: product-focused software across the stack, from interfaces and workflows to the integrations behind them, shaped around real user and business needs. DEEDZ is his independent practice.',
};

export default function AboutPage() {
  return (
    <>
      {/* Identity first: who the visitor is meeting (fullstack introduction,
          portrait, technology marquee) before the creature interlude. */}
      <AboutHero />
      <CreatureExperience />
      <ExperienceSection />
      <ThinkingSection />
      <InterestsSection />
      <ExploringSection />
      <ContactSection />
    </>
  );
}
