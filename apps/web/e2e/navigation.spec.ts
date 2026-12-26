import { expect, test } from '@playwright/test';
import { emailFromMailto, mainNavigation } from './helpers';

test.describe('navigation and contact', () => {
  test('desktop navigation moves Home → Services, About and Playground with active state', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'desktop navigation only');

    const nav = mainNavigation(page);
    await page.goto('/');

    for (const destination of [
      { name: 'Services', path: '/services', heading: /Product engineering, from specification/i },
      { name: 'About', path: '/about', heading: /Full-stack Product Engineer/ },
      { name: 'Playground', path: '/playground', heading: /Proof, not promises\./ },
    ] as const) {
      const link = nav.getByRole('link', { name: destination.name });
      await expect(link).not.toHaveAttribute('aria-current', 'page');
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${destination.path}$`));
      await expect(page.getByRole('heading', { level: 1, name: destination.heading })).toBeVisible();
      await expect(link, `expected ${destination.name} to be marked active`).toHaveAttribute(
        'aria-current',
        'page',
      );
    }
  });

  test('mobile navigation opens, navigates and marks the active page', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'mobile navigation only');

    await page.goto('/');
    // Let hydration attach handlers before clicking (see mobile-layout spec).
    await page.waitForLoadState('networkidle');
    const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    // Opening the menu relabels the button (its accessible name changes).
    await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    // The mobile menu panel is the element referenced by the button's
    // aria-controls; scope links to it so footer links cannot collide.
    const menu = page.locator('#mobile-menu');
    await menu.getByRole('link', { name: 'About' }).click();

    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole('heading', { level: 1, name: /Full-stack Product Engineer/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    // Reopen to verify the active-page marking inside the mobile menu.
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await expect(menu.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  });

  test('primary contact CTA is a valid mailto and the footer hides the address', async ({ page }) => {
    await page.goto('/');

    const contactCta = mainNavigation(page).getByRole('link', { name: 'Contact' });
    await expect(contactCta).toBeVisible();
    const href = await contactCta.getAttribute('href');
    expect(href).not.toBeNull();
    const email = emailFromMailto(href ?? '');
    expect(email, 'mailto destination should look like an email address').toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(new URL(href ?? '').searchParams.get('subject'), 'mailto CTA should carry a subject').toBeTruthy();

    const footer = page.getByRole('contentinfo');
    await expect(footer).toBeAttached();
    expect(
      await footer.innerText(),
      'footer must not expose the email address as visible body text',
    ).not.toContain(email);
  });
});
