import { expect, test } from '@playwright/test';
import { collectPageErrors, expectNoPageErrors } from './helpers';

const routes = [
  { path: '/', heading: /Turn complex product ideas into software people can rely on/i },
  { path: '/services', heading: /Product engineering, from specification to verified software/i },
  { path: '/about', heading: /Full-stack Product Engineer/ },
  { path: '/playground', heading: /Proof, not promises\./ },
] as const;

test.describe('route smoke tests', () => {
  for (const route of routes) {
    test(`renders its primary heading at ${route.path} without page errors`, async ({ page }) => {
      const errors = collectPageErrors(page);

      await page.goto(route.path);

      await expect(
        page.getByRole('heading', { level: 1, name: route.heading }),
        `expected a visible primary heading on ${route.path}`,
      ).toBeVisible();
      expectNoPageErrors(errors);
    });
  }
});
