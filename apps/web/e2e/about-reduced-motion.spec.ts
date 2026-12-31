import { expect, test } from '@playwright/test';

test.describe('about with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('shows the static creature narrative without the WebGL scene', async ({ page }) => {
    await page.goto('/about');
    await expect(
      page.getByRole('heading', { level: 1, name: /Full-stack Product Engineer/ }),
    ).toBeVisible();

    const creature = page.getByRole('region', {
      name: 'A visual metaphor in three states: curiosity, understanding, engineering',
    });
    await creature.scrollIntoViewIfNeeded();
    await expect(creature).toBeVisible();

    // The complete static story is present and usable...
    for (const title of [
      'Every project starts with a question.',
      'Then the relationships appear',
      'Then it takes shape',
    ]) {
      await expect(creature.getByRole('heading', { name: title })).toBeVisible();
    }
    await expect(creature.getByRole('heading', { name: 'The creature is a metaphor, not a mascot.' })).toBeVisible();

    // ...without relying on the animated WebGL canvas.
    await expect(creature.locator('canvas')).toHaveCount(0);

    // The portrait-led opening (introduction first, creature second) is canvas-free.
    await expect(page.getByAltText(/Black-and-white portrait of Mohamed/)).toBeVisible();
    await expect(page.locator('canvas')).toHaveCount(0);
  });
});
