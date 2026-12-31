import type { Metadata } from 'next';
import { HOME_DESCRIPTION, PERSON_ID, pageMetadata, webPageJsonLd } from '@/content/site';
import { CapabilitiesSection } from '@/components/sections/home/CapabilitiesSection';
import { ContactSection } from '@/components/sections/home/ContactSection';
import { FounderSection } from '@/components/sections/home/FounderSection';
import { ProcessSection } from '@/components/sections/home/ProcessSection';
import { ProofSection } from '@/components/sections/home/ProofSection';
import { ServicesIntroSection } from '@/components/sections/home/ServicesIntroSection';
import { HeroSection } from '@/components/sections/hero';

export const metadata: Metadata = pageMetadata({
  title: 'DEEDZ: Product engineering, built with intent',
  description: HOME_DESCRIPTION,
  path: '/',
});

export default function Home() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: '/',
              title: 'DEEDZ: Product engineering, built with intent',
              description: HOME_DESCRIPTION,
              aboutIds: [PERSON_ID],
            }),
          ),
        }}
      />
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
