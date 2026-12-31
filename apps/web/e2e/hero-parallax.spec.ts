import { expect, test } from '@playwright/test';
import { collectPageErrors, emailFromMailto, expectNoPageErrors } from './helpers';

test.describe('home hero (orbital entrance)', () => {
  test('hero, orbital SVG and CTAs render; no horizontal overflow', async ({ page }) => {
    const errors = collectPageErrors(page);

    await page.goto('/');

    const heading = page.getByRole('heading', {
      level: 1,
      name: /Turn complex product ideas into software people can RELY ON\./i,
    });
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('Rely on.');

    // The orbital ring system is the hero's defining visual.
    await expect(page.locator('[data-testid="orbital-rings"] svg')).toBeVisible();

    // Entrance is finite: after it settles the outer wrapper rests at
    // identity (no scroll-linked transform on it). The ambient loop lives
    // on a separate inner wrapper so the two transforms never conflict.
    await page.waitForTimeout(1200);
    // Poll: under parallel load the entrance can still be settling at
    // the first post-wait sample.
    await expect
      .poll(
        async () =>
          page
            .locator('[data-testid="orbital-rings"]')
            .evaluate((el) => getComputedStyle(el).opacity)
            .catch(() => ''),
        { timeout: 5_000 },
      )
      .toBe('1');
    const settledTransform = await page
      .locator('[data-testid="orbital-rings"]')
      .evaluate((el) => getComputedStyle(el).transform);
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(settledTransform);

    const ambient = page.locator('[data-testid="orbital-rings"] .orbital-ambient');
    await expect(ambient).toHaveCount(1);
    const ambientStyle = await ambient.evaluate((el) => {
      const s = getComputedStyle(el);
      return { name: s.animationName, duration: s.animationDuration, iteration: s.animationIterationCount };
    });
    expect(ambientStyle.name).toBe('orbital-ambient');
    expect(ambientStyle.iteration).toBe('infinite');

    // Satellites glide along their ring arcs after the entrance settles:
    // the diamond marker travels a clearly perceptible distance over a
    // few seconds (independent of any pointer interaction).
    const diamond = page.locator('[data-testid="orbital-rings"] svg path[d*="M196 196"]');
    const sampleDiamond = () =>
      diamond.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
      });
    // Sample until moved: arc phase and hydration timing vary under
    // parallel load, so a single fixed window can straddle a turning
    // point. The glide must still be clearly perceptible within seconds.
    const before = await sampleDiamond();
    let moved = 0;
    for (let attempt = 0; attempt < 24 && moved <= 12; attempt++) {
      await page.waitForTimeout(500);
      const now = await sampleDiamond();
      moved = Math.hypot(now.x - before.x, now.y - before.y);
    }
    expect(moved).toBeGreaterThan(12);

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
    // Complete composition immediately: no entrance delay under reduced motion.
    await expect(page.locator('[data-testid="orbital-rings"] svg')).toBeVisible();
    // Poll: under parallel load the read can land mid-hydration swap.
    await expect
      .poll(
        async () =>
          page
            .locator('[data-testid="orbital-rings"]')
            .evaluate((el) => getComputedStyle(el).opacity)
            .catch(() => ''),
        { timeout: 5_000 },
      )
      .toBe('1');
    // Reduced motion disables every orbital loop, entrance included.
    await expect(page.locator('[data-testid="orbital-rings"] .orbital-ambient')).toHaveCount(0);
    const diamond = page.locator('[data-testid="orbital-rings"] svg path[d*="M196 196"]');
    const sampleDiamond = () =>
      diamond.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
      });
    const before = await sampleDiamond();
    await page.waitForTimeout(1500);
    const after = await sampleDiamond();
    expect(Math.hypot(after.x - before.x, after.y - before.y)).toBeLessThan(0.5);

    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);

    // Static prototype: no parallax layers exist to transform.
    await expect(page.locator('[data-parallax-layer]')).toHaveCount(0);
    await expect(
      page.locator('#hero').getByRole('link', { name: 'Discuss a project', exact: true }),
    ).toBeVisible();

    expectNoPageErrors(errors);
  });
});
