import { expect, test } from '@playwright/test';
import { collectPageErrors, expectNoPageErrors } from './helpers';

test.describe('home hero parallax transition', () => {
  test('hero and next section render; uppercase RELY ON.; no horizontal overflow', async ({
    page,
  }) => {
    const errors = collectPageErrors(page);

    await page.goto('/');

    const heading = page.getByRole('heading', {
      level: 1,
      name: /Turn complex product ideas into software people can RELY ON\./i,
    });
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('RELY ON.');

    // Scroll into the next section: it enters as its own plane and the
    // transition creates no horizontal overflow at either project viewport.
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

  test('reduced motion presents the hero statically (no parallax transforms)', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const errors = collectPageErrors(page);

    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: /can RELY ON\./i }),
    ).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);

    for (const layer of ['far', 'mid', 'foreground']) {
      const transform = await page
        .locator(`[data-parallax-layer='${layer}']`)
        .first()
        .evaluate((el) => getComputedStyle(el).transform);
      expect(transform, `expected no parallax transform on the ${layer} layer`).toBe('none');
    }

    expectNoPageErrors(errors);
  });
});
