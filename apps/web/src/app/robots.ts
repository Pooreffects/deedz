import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/content/site';

// Required for metadata routes under `output: 'export'`.
export const dynamic = 'force-static';

// Public crawling stays open for every crawler (wildcard allow). ChatGPT
// Search's discovery crawler is allowed explicitly. GPTBot (model
// training, a separate crawler from OAI-SearchBot) intentionally has no
// rule yet: it falls under the wildcard allow, and whether to allow or
// disallow training use is an owner decision, not made silently here.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
