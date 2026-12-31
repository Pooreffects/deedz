import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/content/site';

// Required for metadata routes under `output: 'export'`.
export const dynamic = 'force-static';

// Exactly the four public, indexable routes. No lastModified (no
// fabricated dates), no priority/changeFrequency (no meaningless
// declarations), no internal or preview URLs.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/about', '/services', '/playground'].map((path) => ({
    url: absoluteUrl(path),
  }));
}
