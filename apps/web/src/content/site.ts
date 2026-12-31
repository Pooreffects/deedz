import type { Metadata } from 'next';

// Central site configuration — the single source for every absolute URL
// the site emits (metadataBase, canonicals, Open Graph, JSON-LD, sitemap,
// robots). Resolved at build time from SITE_URL, normalized to a bare
// origin (no trailing slash, no path), and defaulting to production.
// When the custom domain is connected, set SITE_URL in the Cloudflare
// build environment and rebuild — every generated URL follows. Preview
// builds deliberately keep the production origin: SITE_URL is only ever
// set explicitly, never derived from the deployment URL.
const DEFAULT_SITE_URL = 'https://deedz.pages.dev';

function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return DEFAULT_SITE_URL;
  try {
    return new URL(value).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.SITE_URL);
export const SITE_NAME = 'DEEDZ';

export function absoluteUrl(pathname = '/'): string {
  return `${SITE_URL}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

// Route descriptions — unique per page, shared by <meta>, Open Graph,
// Twitter cards and WebPage structured data.
export const HOME_DESCRIPTION =
  'DEEDZ is Mohamed Benabdellah’s product engineering practice: specification-led full-stack development, product improvement and practical AI integration.';
export const ABOUT_DESCRIPTION =
  'Meet Mohamed Benabdellah, a full-stack product engineer building interfaces, application workflows and integrations around real product needs.';
export const SERVICES_DESCRIPTION =
  'Product engineering from specification to verified software: new product development, existing product improvement and practical AI integration.';
export const PLAYGROUND_DESCRIPTION =
  'Explore deterministic agent trace recordings with inspectable spans, tool calls, failures and retries in an interactive execution timeline.';

export const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'DEEDZ — Product engineering, built with intent. One engineer, end to end.',
} as const;

// Per-page metadata: canonical + Open Graph + Twitter, all derived from
// the central origin so page files never hardcode URLs.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

// Structured data — minimal, factual, consistent with visible content.
// DEEDZ is modeled as a WebSite published by the named person (not a
// multi-person Organization); no sameAs (no verified personal profile
// URLs are published on the site), no ratings/reviews.
export const PERSON_ID = `${SITE_URL}/#mohamed-benabdellah`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const personJsonLd = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Mohamed Benabdellah',
  jobTitle: 'Full-stack Product Engineer',
  description:
    'Full-stack product engineer and the independent practitioner behind DEEDZ, building interfaces, application workflows and integrations around real user and business needs.',
  url: absoluteUrl('/about'),
};

export const websiteJsonLd = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: absoluteUrl('/'),
  description: HOME_DESCRIPTION,
  publisher: { '@id': PERSON_ID },
  inLanguage: 'en',
};

export function webPageJsonLd({
  path,
  title,
  description,
  aboutIds,
}: {
  path: string;
  title: string;
  description: string;
  aboutIds?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    ...(aboutIds?.length ? { about: aboutIds.map((id) => ({ '@id': id })) } : {}),
  };
}

export const SERVICE_IDS = {
  build: `${SITE_URL}/services#new-product-engineering`,
  improve: `${SITE_URL}/services#improving-existing-products`,
  ai: `${SITE_URL}/services#practical-ai-capabilities`,
} as const;

// Mirrors the three offers described in visible Services content.
export const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': SERVICE_IDS.build,
      name: 'New product engineering',
      serviceType: 'Full-stack product development',
      description:
        'Product definition, architecture and full-stack build from first specification to working software, delivered against explicit requirements.',
      provider: { '@id': PERSON_ID },
      url: absoluteUrl('/services'),
    },
    {
      '@type': 'Service',
      '@id': SERVICE_IDS.improve,
      name: 'Improving existing products',
      serviceType: 'Product improvement',
      description:
        'Extend, restructure and improve existing applications, starting with a technical assessment so changes are deliberate, in verified steps.',
      provider: { '@id': PERSON_ID },
      url: absoluteUrl('/services'),
    },
    {
      '@type': 'Service',
      '@id': SERVICE_IDS.ai,
      name: 'Practical AI capabilities',
      serviceType: 'Practical AI integration',
      description:
        'AI integrated into real product workflows where it earns its place: connected to models, tools and data, with defined inputs and outputs, failure handling and verification.',
      provider: { '@id': PERSON_ID },
      url: absoluteUrl('/services'),
    },
  ],
};
