import { expect, test } from '@playwright/test';
import { emailFromMailto, mainNavigation } from './helpers';

test.describe('mobile layout', () => {
  test('all routes fit without horizontal overflow; nav usable, footer hides email', async (
    { page },
    testInfo,
  ) => {
    test.skip(testInfo.project.name !== 'mobile', 'mobile layout only');

    for (const path of ['/', '/services', '/about', '/playground']) {
      await page.goto(path);
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(
        overflow.scrollWidth,
        `expected no horizontal overflow on ${path} at 390px (scrollWidth ${overflow.scrollWidth} > clientWidth ${overflow.clientWidth})`,
      ).toBeLessThanOrEqual(overflow.clientWidth);
    }

    // Mobile navigation remains usable below the desktop breakpoint.
    await page.goto('/');
    // Under heavy parallel load the click can land before hydration attaches
    // handlers; let the page settle first (assertions below still verify the
    // full open → navigate behaviour).
    await page.waitForLoadState('networkidle');
    const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    // Opening the menu relabels the button (its accessible name changes).
    await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await page.locator('#mobile-menu').getByRole('link', { name: 'Playground' }).click();
    await expect(page).toHaveURL(/\/playground$/);

    // The footer must not visibly expose the contact email address.
    const href = await mainNavigation(page).getByRole('link', { name: 'Contact' }).getAttribute('href');
    const email = emailFromMailto(href ?? '');
    const footerText = await page.getByRole('contentinfo').innerText();
    expect(footerText, 'mobile footer must not expose the email address').not.toContain(email);
  });
});
