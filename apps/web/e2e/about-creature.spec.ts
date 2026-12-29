import { expect, test } from '@playwright/test';
import { collectPageErrors, expectNoPageErrors } from './helpers';

// R2.2 regression guard: the About creature (Draco-compressed GLB) must decode
// with the decoder served from the app origin (/draco/), never from a CDN.
// Every off-origin request is recorded and aborted; the test fails if any is
// attempted, if the local decoder/model do not load, or on page errors.
test.describe('about creature network independence', () => {
  test('renders with origin-only network using the local Draco decoder', async ({ page }) => {
    test.skip(
      await page.evaluate(() => {
        const canvas = document.createElement('canvas');
        return !(
          window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
      }),
      'WebGL unavailable in this environment; the static fallback is covered by the reduced-motion spec',
    );

    const errors = collectPageErrors(page);
    const externalRequests: string[] = [];
    page.on('request', (request) => {
      const url = request.url();
      if (url.startsWith('http') && !url.includes('127.0.0.1') && !url.includes('localhost')) {
        externalRequests.push(url);
      }
    });

    let blockedCount = 0;
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.hostname === '127.0.0.1' || url.hostname === 'localhost') return route.continue();
      blockedCount += 1;
      return route.abort('blockedbyclient');
    });

    const localDecoder = page.waitForResponse(
      (r) => r.url().includes('/draco/draco_decoder.wasm') && r.ok(),
      { timeout: 20_000 },
    );
    const model = page.waitForResponse((r) => r.url().includes('/models/model.glb') && r.ok(), {
      timeout: 20_000,
    });

    await page.goto('/about');
    const creature = page.getByRole('region', {
      name: 'A visual metaphor in three states: curiosity, understanding, engineering',
    });
    // Hydration swaps the static section for the animated stage, detaching
    // any element handle held across the swap. Wait for attachment, scroll
    // via a fresh DOM query (the section top does not move during the swap),
    // then poll for the canvas with a re-resolving locator.
    await creature.first().waitFor({ state: 'attached' });
    await page.evaluate(() => {
      document
        .querySelector('section[aria-label^="A visual metaphor in three states"]')
        ?.scrollIntoView({ block: 'start' });
    });

    await expect(creature.locator('canvas')).toBeVisible({ timeout: 20_000 });
    await localDecoder;
    await model;

    expect(externalRequests, 'creature must not request off-origin resources').toEqual([]);
    expect(blockedCount, 'no off-origin request should have been attempted').toBe(0);
    expectNoPageErrors(errors);
  });
});
