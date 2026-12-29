import { expect, test, type Page } from '@playwright/test';
import { collectPageErrors, expectNoPageErrors, mainNavigation } from './helpers';

const BAD_URL = '/this-address-does-not-exist';

async function expect404(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { level: 1, name: 'Nothing here.' })).toBeVisible();
  await expect(page.getByText(/404 \/ NOT FOUND/i)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to DEEDZ' })).toBeVisible();
  // Next.js injects this for not-found responses; assert the real tag exists.
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
}

test.describe('branded 404', () => {
  test('nonexistent URL returns a real 404 with the branded page', async ({ page }) => {
    const errors = collectPageErrors(page);
    const response = await page.goto(BAD_URL);
    expect(response?.status(), 'unmatched URL must return HTTP 404').toBe(404);
    await expect404(page);
    // Chrome logs the 404 document request itself as a console error; that
    // inherent message is not an application error. Everything else must pass.
    expectNoPageErrors(errors.filter((e) => !e.includes('status of 404')));
  });

  test('home-return link navigates to /', async ({ page }) => {
    await page.goto(BAD_URL);
    await expect404(page);
    await page.getByRole('link', { name: 'Back to DEEDZ' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /Turn complex product ideas into software people can rely on\./i }),
    ).toBeVisible();
  });

  for (const theme of ['dark', 'light'] as const) {
    test(`404 renders in the ${theme} theme with a functional theme toggle`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(BAD_URL);
      await expect404(page);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

      const toggle = mainNavigation(page).getByRole('button', {
        name: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      });
      await page.waitForLoadState('networkidle');
      await toggle.click();
      await expect(page.locator('html')).toHaveAttribute(
        'data-theme',
        theme === 'dark' ? 'light' : 'dark',
      );
    });
  }
});

test.describe('logo and icons', () => {
  test('navbar renders the new mark in both themes and it navigates home', async ({ page }) => {
    for (const theme of ['dark', 'light'] as const) {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto('/services');
      await page.waitForLoadState('networkidle');

      const brandLink = mainNavigation(page).getByRole('link', { name: 'DEEDZ home' });
      await expect(brandLink).toBeVisible();
      await expect(brandLink.locator('svg')).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

      await brandLink.click();
      await expect(page).toHaveURL(/\/$/);
    }
  });

  test('icon metadata points at the SVG, Apple and ICO assets', async ({ page }) => {
    await page.goto('/');

    const iconHrefs = await page
      .locator('link[rel="icon"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
    expect(iconHrefs.some((h) => h.includes('icon')), 'expected an /icon asset link').toBe(true);
    expect(iconHrefs.some((h) => h.includes('favicon.ico')), 'expected favicon.ico link').toBe(true);

    const svgHref = iconHrefs.find((h) => h.includes('icon') && !h.includes('favicon'));
    expect(svgHref).toBeTruthy();
    const svgResponse = await page.request.get(svgHref ?? '');
    expect(svgResponse.ok()).toBe(true);
    expect(svgResponse.headers()['content-type']).toContain('image/svg+xml');
    const svgBody = await svgResponse.text();
    expect(svgBody).toContain('viewBox="0 0 64 64"');
    expect(svgBody).toContain('#A6B9C9');

    // Apple touch icon: real PNG at 180x180 (IHDR dimensions).
    const appleHref = await page
      .locator('link[rel="apple-touch-icon"]')
      .first()
      .getAttribute('href');
    expect(appleHref).toBeTruthy();
    const appleResponse = await page.request.get(appleHref ?? '');
    expect(appleResponse.ok()).toBe(true);
    const appleBody = await appleResponse.body();
    expect(appleBody.subarray(1, 4).toString()).toBe('PNG');
    expect(appleBody.readUInt32BE(16)).toBe(180);
    expect(appleBody.readUInt32BE(20)).toBe(180);

    // favicon.ico: multi-resolution ICO with 16/32/48 PNG entries.
    const icoHref = iconHrefs.find((h) => h.includes('favicon.ico'));
    const icoResponse = await page.request.get(icoHref ?? '');
    expect(icoResponse.ok()).toBe(true);
    const ico = await icoResponse.body();
    expect(ico.readUInt16LE(0)).toBe(0);
    expect(ico.readUInt16LE(2)).toBe(1);
    expect(ico.readUInt16LE(4)).toBe(3);
    const widths = [0, 1, 2].map((i) => ico.readUInt8(6 + i * 16));
    expect(widths).toEqual([16, 32, 48]);
  });
});
