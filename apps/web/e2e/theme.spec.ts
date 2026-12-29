import { expect, test, type Page } from '@playwright/test';
import { collectPageErrors, expectNoPageErrors, mainNavigation } from './helpers';

const STORAGE_KEY = 'deedz-theme';

// The switch always names the theme it will switch TO.
function themeToggle(page: Page) {
  return mainNavigation(page).getByRole('button', { name: /Switch to (light|dark) theme/ });
}

async function expectTheme(page: Page, theme: 'light' | 'dark'): Promise<void> {
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', theme);
  if (theme === 'light') {
    await expect(html).toHaveClass(/\blight\b/);
  } else {
    await expect(html).toHaveClass(/\bdark\b/);
  }
  await expect(themeToggle(page)).toHaveAttribute(
    'aria-label',
    theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme',
  );
}

async function storedTheme(page: Page): Promise<string | null> {
  return page.evaluate((key) => window.localStorage.getItem(key), STORAGE_KEY);
}

test.describe('theme switch', () => {
  test('toggle changes dark to light and persists the choice', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expectTheme(page, 'dark');
    expect(await storedTheme(page)).toBeNull();

    await themeToggle(page).click();

    await expectTheme(page, 'light');
    expect(await storedTheme(page)).toBe('light');
    expectNoPageErrors(errors);
  });

  test('toggle changes light to dark and persists the choice', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expectTheme(page, 'light');

    await themeToggle(page).click();

    await expectTheme(page, 'dark');
    expect(await storedTheme(page)).toBe('dark');
    expectNoPageErrors(errors);
  });

  test('explicit selection persists after reload and wins over the system', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await themeToggle(page).click();
    await expectTheme(page, 'light');

    await page.reload();
    await page.waitForLoadState('networkidle');
    await expectTheme(page, 'light');

    // The stored choice still wins when the OS preference changes afterwards.
    await page.emulateMedia({ colorScheme: 'light' });
    await expectTheme(page, 'light');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expectTheme(page, 'light');
  });

  test('selection persists across navigation', async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await themeToggle(page).click();
    await expectTheme(page, 'light');

    const nav = mainNavigation(page);
    if (testInfo.project.name === 'mobile') {
      await nav.getByRole('button', { name: 'Open navigation menu' }).click();
      await nav.locator('#mobile-menu').getByRole('link', { name: 'Services' }).click();
    } else {
      await nav.getByRole('link', { name: 'Services' }).click();
    }

    await expect(page).toHaveURL(/\/services$/);
    await page.waitForLoadState('networkidle');
    await expectTheme(page, 'light');
    expect(await storedTheme(page)).toBe('light');
  });

  test('first visit follows a light system preference when nothing is stored', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');

    await expectTheme(page, 'light');
    expect(await storedTheme(page)).toBeNull();
  });

  test('first visit follows a dark system preference and later system changes', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');

    await expectTheme(page, 'dark');
    expect(await storedTheme(page)).toBeNull();

    // With no explicit choice, a subsequent OS change is respected live.
    await page.emulateMedia({ colorScheme: 'light' });
    await expectTheme(page, 'light');
  });

  test('theme control is keyboard accessible with the correct accessible name', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expectTheme(page, 'dark');

    const toggle = themeToggle(page);
    await expect(toggle).toHaveAttribute('type', 'button');

    // Tab from the top of the page until the switch receives keyboard focus;
    // the global :focus-visible rule must then paint a visible outline.
    let focused = false;
    for (let attempt = 0; attempt < 12 && !focused; attempt += 1) {
      await page.keyboard.press('Tab');
      focused = await toggle.evaluate((el) => document.activeElement === el);
    }
    expect(focused, 'theme switch should be reachable by Tab').toBe(true);
    await expect(toggle).toBeFocused();
    const outline = await toggle.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return { style: style.outlineStyle, width: style.outlineWidth };
    });
    expect(outline.style).not.toBe('none');
    expect(outline.width).toBe('2px');

    // Enter activates the native button; Space does the same on the way back.
    await page.keyboard.press('Enter');
    await expectTheme(page, 'light');
    await page.keyboard.press(' ');
    await expectTheme(page, 'dark');
  });
});
