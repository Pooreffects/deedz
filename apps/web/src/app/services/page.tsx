import type { Metadata } from 'next';
import {
  SERVICE_IDS,
  SERVICES_DESCRIPTION,
  pageMetadata,
  servicesJsonLd,
  webPageJsonLd,
} from '@/content/site';
import { ContactSection } from '@/components/sections/home/ContactSection';
import { EngagementSection } from '@/components/sections/services/EngagementSection';
import { HowItWorksSection } from '@/components/sections/services/HowItWorksSection';
import { OfferAiSection } from '@/components/sections/services/OfferAiSection';
import { OfferBuildSection } from '@/components/sections/services/OfferBuildSection';
import { OfferImproveSection } from '@/components/sections/services/OfferImproveSection';
import { ServicesHero } from '@/components/sections/services/ServicesHero';

export const metadata: Metadata = pageMetadata({
  title: 'Services | DEEDZ',
  description: SERVICES_DESCRIPTION,
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: '/services',
              title: 'Services | DEEDZ',
              description: SERVICES_DESCRIPTION,
              aboutIds: [SERVICE_IDS.build, SERVICE_IDS.improve, SERVICE_IDS.ai],
            }),
          ),
        }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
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
