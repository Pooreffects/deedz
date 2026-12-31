import type { Metadata } from 'next';
import { ABOUT_DESCRIPTION, PERSON_ID, pageMetadata, webPageJsonLd } from '@/content/site';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { ExperienceSection } from '@/components/sections/about/ExperienceSection';
import { ThinkingSection } from '@/components/sections/about/ThinkingSection';
import { CreatureExperience } from '@/components/sections/about/CreatureExperience';
import { InterestsSection } from '@/components/sections/about/InterestsSection';
import { ExploringSection } from '@/components/sections/about/ExploringSection';
import { ContactSection } from '@/components/sections/home/ContactSection';

export const metadata: Metadata = pageMetadata({
  title: 'About | DEEDZ',
  description: ABOUT_DESCRIPTION,
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: '/about',
              title: 'About | DEEDZ',
              description: ABOUT_DESCRIPTION,
              aboutIds: [PERSON_ID],
            }),
          ),
        }}
      />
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
