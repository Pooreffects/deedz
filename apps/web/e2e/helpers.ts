import { expect, type Page } from '@playwright/test';

// Browser noise that is not an application error: the missing favicon probe
// Chrome makes on navigation. Everything else reported as a console error or
// an uncaught page error fails the test that observed it.
function isIgnoredBrowserNoise(text: string): boolean {
  return text.includes('favicon');
}

/** Collect uncaught page errors and console errors emitted after this call. */
export function collectPageErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(`uncaught page error: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const text = message.text();
    if (!isIgnoredBrowserNoise(text)) errors.push(`console error: ${text}`);
  });
  return errors;
}

export function expectNoPageErrors(errors: string[]): void {
  expect(errors, 'expected no uncaught page errors or console errors').toEqual([]);
}

// The primary navigation is the first navigation landmark in the page; the
// footer navigation is a second, labelled one. `getByRole` matches only
// elements exposed in the accessibility tree, so this also resolves to the
// contact link variant rendered for the active viewport (desktop/mobile).
export function mainNavigation(page: Page) {
  return page.getByRole('navigation').first();
}

/** The email address behind a `mailto:` href, e.g. the primary contact CTA. */
export function emailFromMailto(href: string): string {
  expect(href, `expected a mailto: destination, got "${href}"`).toMatch(/^mailto:/i);
  return decodeURIComponent(new URL(href).pathname);
}
