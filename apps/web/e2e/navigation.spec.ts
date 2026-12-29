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

  test('desktop underline is persistent on the active route and reveals on hover and focus', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'desktop underline only');

    const nav = mainNavigation(page);
    await page.goto('/services');
    await page.waitForLoadState('networkidle');

    // Tailwind v4 scale-x-* uses the CSS `scale` property, not `transform`,
    // so measure the rendered (post-scale) width against the layout width.
    const scaleXOf = (link: ReturnType<typeof nav.getByRole>) =>
      link
        .locator('span[aria-hidden="true"]')
        .first()
        .evaluate((el) => {
          const layoutWidth = (el as HTMLElement).offsetWidth;
          return layoutWidth === 0 ? 0 : el.getBoundingClientRect().width / layoutWidth;
        });

    // Active route: underline shown at rest (scaleX 1), aria-current kept.
    const services = nav.getByRole('link', { name: 'Services' });
    await expect(services).toHaveAttribute('aria-current', 'page');
    await expect.poll(() => scaleXOf(services)).toBeGreaterThan(0.99);

    // Inactive link: underline hidden at rest, revealed by hover...
    const playground = nav.getByRole('link', { name: 'Playground' });
    await expect.poll(() => scaleXOf(playground)).toBe(0);
    await playground.hover();
    await expect.poll(() => scaleXOf(playground)).toBeGreaterThan(0.95);

    // ...and by keyboard focus (same affordance, no hover-only behaviour).
    await page.mouse.move(0, 0);
    let focused = false;
    for (let attempt = 0; attempt < 12 && !focused; attempt += 1) {
      await page.keyboard.press('Tab');
      focused = await playground.evaluate((el) => document.activeElement === el);
    }
    expect(focused, 'Playground link should be reachable by Tab').toBe(true);
    await expect.poll(() => scaleXOf(playground)).toBeGreaterThan(0.95);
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
