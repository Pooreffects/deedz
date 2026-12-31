import { expect, test, type Page } from '@playwright/test';
import { collectPageErrors, expectNoPageErrors } from './helpers';

// Production origin by design (SITE_URL default in src/content/site.ts):
// canonical/OG/JSON-LD absolute URLs must use it even though the suite
// itself runs against the local static export server.
const ORIGIN = 'https://deedz.pages.dev';

const ROUTES = [
  {
    path: '/',
    title: 'DEEDZ: Product engineering, built with intent',
    description:
      'DEEDZ is Mohamed Benabdellah’s product engineering practice: specification-led full-stack development, product improvement and practical AI integration.',
  },
  {
    path: '/about',
    title: 'About | DEEDZ',
    description:
      'Meet Mohamed Benabdellah, a full-stack product engineer building interfaces, application workflows and integrations around real product needs.',
  },
  {
    path: '/services',
    title: 'Services | DEEDZ',
    description:
      'Product engineering from specification to verified software: new product development, existing product improvement and practical AI integration.',
  },
  {
    path: '/playground',
    title: 'Playground | DEEDZ',
    description:
      'Explore deterministic agent trace recordings with inspectable spans, tool calls, failures and retries in an interactive execution timeline.',
  },
] as const;

type JsonLd = Record<string, unknown>;

async function readJsonLd(page: Page): Promise<JsonLd[]> {
  const texts = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) => els.map((el) => el.textContent ?? ''));
  expect(texts.length, 'expected at least one JSON-LD script').toBeGreaterThan(0);
  const objects: JsonLd[] = [];
  for (const text of texts) {
    const parsed = JSON.parse(text) as JsonLd;
    if (Array.isArray(parsed['@graph'])) objects.push(...(parsed['@graph'] as JsonLd[]));
    else objects.push(parsed);
  }
  return objects;
}

test.describe('technical SEO metadata', () => {
  for (const route of ROUTES) {
    test(`${route.path} has unique title/description, canonical, OG/Twitter and one H1`, async ({
      page,
    }) => {
      const errors = collectPageErrors(page);
      await page.goto(route.path);

      await expect(page).toHaveTitle(route.title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        route.description,
      );
      // Next normalizes the root canonical to the bare origin (no trailing
      // slash); other routes keep their path. Both are correct canonicals.
      const expectedCanonical = route.path === '/' ? ORIGIN : `${ORIGIN}${route.path}`;
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        expectedCanonical,
      );

      const robotsMeta = page.locator('meta[name="robots"]');
      if ((await robotsMeta.count()) > 0) {
        await expect(robotsMeta.first()).not.toHaveAttribute('content', /noindex/);
      }

      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);

      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        'content',
        route.title,
      );
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
        'content',
        route.description,
      );
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
      await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
        'content',
        'DEEDZ',
      );
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        expectedCanonical,
      );
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        `${ORIGIN}/og-image.png`,
      );
      await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
        'content',
        '1200',
      );
      await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
        'content',
        '630',
      );
      await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
        'content',
        /DEEDZ/,
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        'content',
        'summary_large_image',
      );
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
        'content',
        `${ORIGIN}/og-image.png`,
      );

      expectNoPageErrors(errors);
    });
  }

  test('titles and descriptions are unique across routes', async ({ page }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const route of ROUTES) {
      await page.goto(route.path);
      titles.add(await page.title());
      descriptions.add(
        (await page.locator('meta[name="description"]').getAttribute('content')) ?? '',
      );
    }
    expect(titles.size).toBe(ROUTES.length);
    expect(descriptions.size).toBe(ROUTES.length);
  });

  test('social image resolves as PNG at the expected size', async ({ page }) => {
    const response = await page.request.get('/og-image.png');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/png');
    expect(Number(response.headers()['content-length'])).toBeGreaterThan(10_000);
  });
});

test.describe('structured data (AEO/GEO entity clarity)', () => {
  test('Person and WebSite entities are present and consistent on every route', async ({
    page,
  }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      const objects = await readJsonLd(page);
      const person = objects.find((o) => o['@type'] === 'Person');
      const website = objects.find((o) => o['@type'] === 'WebSite');
      const webpage = objects.find((o) => o['@type'] === 'WebPage');
      expect(person, `${route.path} Person`).toMatchObject({
        name: 'Mohamed Benabdellah',
        jobTitle: 'Full-stack Product Engineer',
      });
      expect(person?.['@id']).toBe(`${ORIGIN}/#mohamed-benabdellah`);
      expect(website, `${route.path} WebSite`).toMatchObject({ name: 'DEEDZ' });
      expect(webpage, `${route.path} WebPage`).toMatchObject({
        url: `${ORIGIN}${route.path}`,
      });
      expect(JSON.stringify(objects)).not.toContain('AggregateRating');
    }
  });

  test('Services page describes the three offers as Services provided by the Person', async ({
    page,
  }) => {
    await page.goto('/services');
    const objects = await readJsonLd(page);
    const services = objects.filter((o) => o['@type'] === 'Service');
    expect(services).toHaveLength(3);
    expect(services.map((s) => s.name)).toEqual(
      expect.arrayContaining([
        'New product engineering',
        'Improving existing products',
        'Practical AI capabilities',
      ]),
    );
    for (const service of services) {
      expect(service.provider).toMatchObject({ '@id': `${ORIGIN}/#mohamed-benabdellah` });
      expect(String(service.description).length).toBeGreaterThan(40);
    }
  });

  test('visible content states who Mohamed Benabdellah and DEEDZ are', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toContainText('Mohamed Benabdellah');
    await page.goto('/about');
    await expect(
      page.getByRole('heading', { level: 1, name: /Full-stack Product Engineer/ }),
    ).toBeVisible();
    await expect(page.locator('body')).toContainText('Mohamed Benabdellah');
    // Crawlable internal navigation to every public route.
    for (const route of ROUTES) {
      await expect(page.locator(`a[href="${route.path}"]`).first()).toBeAttached();
    }
    // Informative image carries descriptive alt text.
    const alt = await page
      .locator('img[src*="portrait-black-white"]')
      .first()
      .getAttribute('alt');
    expect(alt).toContain('Mohamed Benabdellah');
  });
});

test.describe('crawling: robots.txt and sitemap.xml', () => {
  test('robots.txt allows public crawling and OAI-SearchBot, declares the sitemap, and sets no GPTBot rule', async ({
    page,
  }) => {
    const response = await page.request.get('/robots.txt');
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
    expect(text).toMatch(/User-Agent: OAI-SearchBot[\s\S]*?Allow: \//i);
    expect(text).toMatch(/User-Agent: \*/i);
    // GPTBot policy is intentionally unset (wildcard allow applies);
    // lock that in so the decision is never changed silently.
    expect(text).not.toContain('GPTBot');
    expect(text.toLowerCase()).not.toContain('disallow: /');
  });

  test('sitemap.xml lists exactly the four public routes with production URLs', async ({
    page,
  }) => {
    const response = await page.request.get('/sitemap.xml');
    expect(response.status()).toBe(200);
    const xml = await response.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(new Set(locs)).toEqual(
      new Set(ROUTES.map((r) => `${ORIGIN}${r.path}`)),
    );
    expect(xml).not.toContain('_not-found');
    expect(xml).not.toContain('<lastmod>');
    expect(xml).not.toContain('<priority>');
    expect(xml).not.toContain('<changefreq>');
  });
});

test.describe('SEO content without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('identity and service content are present in the initial HTML', async ({ page }) => {
    await page.goto('/about');
    await expect(
      page.getByRole('heading', { level: 1, name: /Full-stack Product Engineer/ }),
    ).toBeVisible();
    await expect(page.locator('body')).toContainText('Mohamed Benabdellah');
    await page.goto('/services');
    await expect(page.locator('body')).toContainText('New product engineering');
    await expect(page.locator('body')).toContainText('Practical AI capabilities');
  });
});
