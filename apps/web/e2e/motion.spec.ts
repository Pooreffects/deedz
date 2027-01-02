import { expect, test, type Page } from '@playwright/test';
import { collectPageErrors, expectNoPageErrors } from './helpers';

async function hasFinePointer(page: Page): Promise<boolean> {
  return page.evaluate(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);
}

function cursorState(page: Page) {
  return page.evaluate(() => {
    const root = document.querySelector<HTMLElement>('[data-testid="bulb-cursor"]');
    return {
      count: document.querySelectorAll('[data-testid="bulb-cursor"]').length,
      state: root?.getAttribute('data-state') ?? '',
      active: root?.getAttribute('data-active') ?? '',
      transform: root?.style.transform ?? '',
    };
  });
}

test.describe('bulb cursor in header and hero', () => {
  test('cursor activates in scope, adopts link state, and deactivates on leave', async ({
    page,
  }) => {
    test.skip(!(await hasFinePointer(page)), 'fine pointer required');
    const errors = collectPageErrors(page);
    await page.goto('/');
    await page.waitForTimeout(1500);
    await expect(page.locator('[data-testid="bulb-cursor"]')).toBeAttached();
    // Tiny bulb: ~18px box at rest (bulb itself ~14px tall).
    const restBox = await page.locator('[data-testid="bulb-cursor"]').boundingBox();
    expect(restBox?.height ?? 99).toBeLessThanOrEqual(20);

    // Native cursor hidden inside the scope while the bulb cursor runs.
    const nativeCursor = await page
      .getByRole('navigation')
      .first()
      .getByRole('link', { name: 'About' })
      .evaluate((el) => getComputedStyle(el).cursor);
    expect(nativeCursor).toBe('none');

    const aboutLink = page.getByRole('navigation').first().getByRole('link', { name: 'About' });
    await aboutLink.hover();
    await expect.poll(async () => (await cursorState(page)).state, { timeout: 5_000 }).toBe('link');
    await expect.poll(async () => (await cursorState(page)).active, { timeout: 5_000 }).toBe('true');
    // No magnetic displacement: the link keeps no inline transform.
    expect(await aboutLink.evaluate((el) => el.style.transform)).toBe('');

    // Leaving both scopes (scroll past the hero, then move) deactivates it.
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(700);
    await page.mouse.move(720, 500, { steps: 12 });
    await expect.poll(async () => (await cursorState(page)).active, { timeout: 5_000 }).toBe('false');

    expectNoPageErrors(errors);
  });

  test('cursor adopts CTA and scene states while the headline stays still', async ({ page }) => {
    test.skip(!(await hasFinePointer(page)), 'fine pointer required');
    const errors = collectPageErrors(page);
    await page.goto('/');
    await page.waitForTimeout(1800);

    const headline = page.getByRole('heading', { level: 1 });
    const headlineBefore = await headline.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y };
    });

    const cta = page.locator('#hero').getByRole('link', { name: 'Discuss a project', exact: true });
    await cta.hover();
    await expect.poll(async () => (await cursorState(page)).state, { timeout: 5_000 }).toBe('cta');

    // Scene state over a glow-reactive background object.
    const target = page.locator('[data-glow-target]').first();
    const box = await target.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2, { steps: 18 });
    await expect.poll(async () => (await cursorState(page)).state, { timeout: 5_000 }).toBe('scene');
    const { transform } = await cursorState(page);
    expect(transform).toContain('translate3d(');
    // The nearby object reacts: its --glow rises above resting 0.
    await expect
      .poll(async () => Number(await target.evaluate((el) => el.style.getPropertyValue('--glow') || '0')), {
        timeout: 5_000,
      })
      .toBeGreaterThan(0.2);

    const headlineAfter = await headline.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y };
    });
    expect(Math.abs(headlineAfter.x - headlineBefore.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(headlineAfter.y - headlineBefore.y)).toBeLessThanOrEqual(1);

    expectNoPageErrors(errors);
  });

  test('CTA and Process supplied illustrations render and complete loading', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/');
    await page.waitForTimeout(1200);
    const ctaImg = page.locator('#contact img[src*="cta-illu"]');
    await ctaImg.scrollIntoViewIfNeeded();
    await expect(ctaImg).toBeVisible();
    await expect
      .poll(
        async () =>
          ctaImg
            .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)
            .catch(() => false),
        { timeout: 10_000 },
      )
      .toBe(true);
    const processImg = page.locator('#process img[src*="process-illu"]');
    await processImg.scrollIntoViewIfNeeded();
    await expect(processImg).toBeVisible();
    await expect
      .poll(
        async () =>
          processImg
            .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)
            .catch(() => false),
        { timeout: 10_000 },
      )
      .toBe(true);
    expectNoPageErrors(errors);
  });

  test('visual-variant figures reveal and settle visible on scroll', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/');
    // Let hydration finish (Reveal swaps its plain SSR node for the
    // motion node on mount; scrolling during the swap detaches it).
    await page.waitForTimeout(1500);
    const figure = page.locator('[data-reveal-variant="visual"]').first();
    await figure.waitFor({ state: 'attached', timeout: 10_000 });
    await figure.scrollIntoViewIfNeeded();
    await expect
      .poll(
        async () =>
          figure.evaluate((el) => getComputedStyle(el).opacity).catch(() => ''),
        { timeout: 5_000 },
      )
      .toBe('1');
    expectNoPageErrors(errors);
  });
});

test.describe('services improvement journey', () => {
  test('toggle expands and collapses the Assess/Plan/Improve journey', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/services');
    const toggle = page.locator('button[aria-controls="improve-journey"]');
    await toggle.scrollIntoViewIfNeeded();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#improve-journey')).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#improve-journey')).toBeVisible();
    await expect(page.locator('#improve-journey')).toContainText('Assess');
    await expect(page.locator('#improve-journey')).toContainText('prioritised improvement plan');
    await expect(page.locator('#improve-journey')).toContainText('implemented and verified step by step');

    // Keyboard collapse via Enter on the focused toggle.
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#improve-journey')).toBeHidden();
    // The plain list returns in the collapsed state.
    await expect(page.locator('#improve dl')).toBeVisible();

    expectNoPageErrors(errors);
  });
});

test.describe('reduced motion disables the bulb cursor', () => {
  test.use({ reducedMotion: 'reduce' });

  test('no bulb cursor is rendered or tracked', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/');
    await page.mouse.move(1200, 36, { steps: 10 });
    await page.waitForTimeout(800);
    await expect(page.locator('[data-testid="bulb-cursor"]')).toHaveCount(0);
    expectNoPageErrors(errors);
  });

  test('improvement journey still expands without animation', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/services');
    const toggle = page.locator('button[aria-controls="improve-journey"]');
    await toggle.scrollIntoViewIfNeeded();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#improve-journey')).toBeVisible();
    await expect(page.locator('#improve-journey')).toContainText('Improve');
    expectNoPageErrors(errors);
  });
});
