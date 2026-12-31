import { expect, test, type Page } from '@playwright/test';
import { collectPageErrors, expectNoPageErrors, mainNavigation } from './helpers';

async function navTo(page: Page, testInfo: { project: { name: string } }, linkName: string) {
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await page.locator('#mobile-menu').getByRole('link', { name: linkName }).click();
  } else {
    await mainNavigation(page).getByRole('link', { name: linkName }).click();
  }
}

test.describe('route transitions', () => {
  test('initial page load bypasses the transition overlay', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: /can RELY ON\./i }),
    ).toBeVisible();
    await page.waitForTimeout(800);
    await expect(page.locator('[data-testid="route-transition"]')).toHaveCount(0);
    expectNoPageErrors(errors);
  });

  test('internal navigation shows the wordmark split then cleans up', async ({ page }, testInfo,
  ) => {
    const errors = collectPageErrors(page);
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: /can RELY ON\./i }),
    ).toBeVisible();

    await navTo(page, testInfo, 'About');

    // The overlay appears during the internal navigation…
    await expect
      .poll(() => page.locator('[data-testid="route-transition"]').count(), {
        timeout: 5_000,
      })
      .toBeGreaterThan(0);
    // Oversized Inter text wordmark only — no separate logo/graphic mark.
    // Capture size/text/media atomically during the brief overlay window
    // so the read cannot race the unmount on a loaded machine.
    let captured: { size: number; text: string; media: number } = { size: 0, text: '', media: -1 };
    for (let attempt = 0; attempt < 100 && captured.size < 80; attempt++) {
      captured = await page
        .evaluate(() => {
          const wordmark = document.querySelector('[data-testid="route-wordmark"]');
          const overlay = document.querySelector('[data-testid="route-transition"]');
          return {
            size: wordmark ? parseFloat(getComputedStyle(wordmark).fontSize) : 0,
            text: wordmark ? (wordmark.textContent ?? '') : '',
            media: overlay ? overlay.querySelectorAll('svg, img').length : -1,
          };
        })
        .catch(() => captured);
      if (captured.size < 80) await page.waitForTimeout(20);
    }
    expect(captured.text).toBe('DEEDZ');
    expect(captured.media).toBe(0);
    expect(captured.size).toBeGreaterThanOrEqual(80);
    await expect(page).toHaveURL(/\/about$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /Full-stack Product Engineer/ }),
    ).toBeVisible();
    // …and always unmounts afterwards (page never left covered).
    await expect(page.locator('[data-testid="route-transition"]')).toHaveCount(0, {
      timeout: 5_000,
    });
    expectNoPageErrors(errors);
  });

  test('browser back returns home and cleans up', async ({ page }, testInfo) => {
    const errors = collectPageErrors(page);
    await page.goto('/');
    await navTo(page, testInfo, 'About');
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator('[data-testid="route-transition"]')).toHaveCount(0, {
      timeout: 5_000,
    });

    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /can RELY ON\./i }),
    ).toBeVisible();
    await expect(page.locator('[data-testid="route-transition"]')).toHaveCount(0, {
      timeout: 5_000,
    });
    expectNoPageErrors(errors);
  });

  test('rapid successive navigation settles on the latest route', async ({ page }, testInfo,
  ) => {
    const errors = collectPageErrors(page);
    await page.goto('/');

    await navTo(page, testInfo, 'About');
    // Immediately navigate again while any transition is still running.
    await navTo(page, testInfo, 'Playground');

    await expect(page).toHaveURL(/\/playground$/);
    await expect(page.getByRole('heading', { level: 1, name: /Proof, not promises\./ })).toBeVisible();
    await expect(page.locator('[data-testid="route-transition"]')).toHaveCount(0, {
      timeout: 5_000,
    });
    expectNoPageErrors(errors);
  });

  test.describe('reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('bypasses the split sequence entirely', async ({ page }, testInfo) => {
      const errors = collectPageErrors(page);
      await page.goto('/');
      await navTo(page, testInfo, 'About');
      await expect(page).toHaveURL(/\/about$/);
      await expect(
        page.getByRole('heading', { level: 1, name: /Full-stack Product Engineer/ }),
      ).toBeVisible();
      await page.waitForTimeout(800);
      await expect(page.locator('[data-testid="route-transition"]')).toHaveCount(0);
      expectNoPageErrors(errors);
    });
  });
});
