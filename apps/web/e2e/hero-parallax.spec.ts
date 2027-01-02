import { expect, test } from '@playwright/test';
import { collectPageErrors, emailFromMailto, expectNoPageErrors } from './helpers';

test.describe('home hero (typography-led)', () => {
  test('hero, atmospheric background and CTAs render; no horizontal overflow', async ({ page }) => {
    const errors = collectPageErrors(page);

    await page.goto('/');

    const heading = page.getByRole('heading', {
      level: 1,
      name: /Turn complex product ideas into software people can RELY ON\./i,
    });
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('Rely on.');

    // Typography-led hero: layered background, no large illustration.
    await expect(page.locator('[data-testid="hero-background"]')).toBeVisible();
    await expect(
      page.locator('[data-testid="hero-background"] .float-obj:not(.float-extra)').first(),
    ).toBeVisible();
    expect(await page.locator('[data-testid="hero-background"] .float-obj').count()).toBeGreaterThanOrEqual(2);
    await expect(page.locator('img[src*="hero-illu"]')).toHaveCount(0);
    await expect(page.locator('[data-testid="hero-illustration"]')).toHaveCount(0);

    // Primary and secondary calls to action remain available (hero-scoped:
    // the same labels repeat in later sections and the footer).
    const hero = page.locator('#hero');
    const cta = hero.getByRole('link', { name: 'Discuss a project', exact: true });
    await expect(cta).toBeVisible();
    emailFromMailto((await cta.getAttribute('href')) ?? '');
    await expect(hero.getByRole('link', { name: 'Explore the Playground' })).toBeVisible();

    // Scrolling into Capabilities creates no horizontal overflow.
    await page
      .getByRole('heading', { level: 2, name: /Built for the problems between idea and product\./ })
      .scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(
      overflow.scrollWidth,
      `expected no horizontal overflow after hero scroll (scrollWidth ${overflow.scrollWidth} > clientWidth ${overflow.clientWidth})`,
    ).toBeLessThanOrEqual(overflow.clientWidth);

    expectNoPageErrors(errors);
  });

  test('reduced motion renders the same static composition', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const errors = collectPageErrors(page);

    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: /can RELY ON\./i }),
    ).toBeVisible();
    // Complete static background immediately: no float/spin animation.
    await expect(page.locator('[data-testid="hero-background"]')).toBeVisible();
    const floatAnimation = await page
      .locator('[data-testid="hero-background"] .float-obj')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(floatAnimation).toBe('none');
    await expect(page.locator('[data-parallax-layer]')).toHaveCount(0);

    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);
    await expect(
      page.locator('#hero').getByRole('link', { name: 'Discuss a project', exact: true }),
    ).toBeVisible();

    expectNoPageErrors(errors);
  });
});
