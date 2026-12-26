import { expect, test, type Page } from '@playwright/test';

function workbench(page: Page) {
  return page.getByRole('region', { name: 'Agent Trace Explorer workbench' });
}

function inspector(page: Page) {
  return page.getByRole('complementary', { name: 'Event inspector' });
}

// The playback readout announces position as visible text, e.g.
// "t = 1.0 / 7 ticks · event 2 of 7". Parse it rather than probing the DOM.
async function readPlayback(page: Page): Promise<{ offset: number; event: number } | null> {
  const text = await page.getByText(/event \d+ of \d+/).first().textContent();
  const match = text?.match(/t =\s*([\d.]+).*event (\d+) of/);
  return match ? { offset: Number(match[1]), event: Number(match[2]) } : null;
}

test.describe('agent trace explorer', () => {
  test('switches fixtures and follows the failed span and retry relationship', async ({ page }) => {
    await page.goto('/playground');
    const explorer = workbench(page);
    const panel = inspector(page);

    // Default fixture is the successful execution.
    await expect(explorer.getByRole('heading', { name: 'Successful execution' })).toBeVisible();

    // Switch to the failure/recovery fixture.
    const failureFixture = explorer.getByRole('button', { name: /Failure and recovery/ });
    await failureFixture.click();
    await expect(failureFixture).toHaveAttribute('aria-pressed', 'true');
    await expect(explorer.getByRole('heading', { name: 'Failure and recovery' })).toBeVisible();
    await expect(explorer.getByText('6 spans · 9 events · t0–8')).toBeVisible();

    // Select the failed span via its textual event-list entry (the supported
    // text alternative to the waterfall) and check the failure in the inspector.
    await explorer.getByRole('button', { name: /^t3 span tool invocation \(failed\)/ }).click();
    await expect(panel.getByRole('heading', { name: 'tool invocation (failed)' })).toBeVisible();
    // Status is shown twice by design (chip + Status row); assert on the
    // Status row's value cell to keep the locator unambiguous. (A <dd>'s
    // contents are not its accessible name, hence the element+text filter.)
    await expect(panel.locator('dd').filter({ hasText: 'Failure' })).toBeVisible();
    await expect(panel.getByText('Error recorded')).toBeVisible();
    await expect(
      panel.getByText('Tool timed out before returning a result (recorded fixture error).'),
    ).toBeVisible();

    // Select the retry span: it is a distinct Retry state with a retry-of link.
    await explorer.getByRole('button', { name: /^t4 span tool invocation \(retry\)/ }).click();
    await expect(panel.getByRole('heading', { name: 'tool invocation (retry)' })).toBeVisible();
    await expect(panel.locator('dd').filter({ hasText: 'Retry' })).toBeVisible();

    // Following the retry relationship returns to the failed span.
    await panel.getByRole('button', { name: 'tool invocation (failed)' }).click();
    await expect(panel.getByRole('heading', { name: 'tool invocation (failed)' })).toBeVisible();
    await expect(
      panel.getByText('Tool timed out before returning a result (recorded fixture error).'),
    ).toBeVisible();

    // Switching back restores the successful fixture.
    const successFixture = explorer.getByRole('button', { name: /Successful execution/ });
    await successFixture.click();
    await expect(successFixture).toHaveAttribute('aria-pressed', 'true');
    await expect(explorer.getByRole('heading', { name: 'Successful execution' })).toBeVisible();
    await expect(explorer.getByText('5 spans · 7 events · t0–7')).toBeVisible();
  });

  test('playback advances the readout and pause stops it', async ({ page }) => {
    await page.goto('/playground');
    await expect.poll(() => readPlayback(page)).toEqual({ offset: 0, event: 1 });

    await page.getByRole('button', { name: 'Play recorded trace' }).click();
    await expect.poll(() => readPlayback(page), { timeout: 10_000 }).toEqual(
      expect.objectContaining({ offset: expect.any(Number) }),
    );
    const advanced = await readPlayback(page);
    expect(advanced?.offset ?? 0, 'playback should have moved past tick 0').toBeGreaterThan(0);

    await page.getByRole('button', { name: 'Pause playback' }).click();
    await expect(page.getByRole('button', { name: 'Play recorded trace' })).toBeVisible();
    const pausedAt = await readPlayback(page);

    // Wait longer than one playback tick (800ms per fixture tick) so a
    // still-running playhead would visibly move, then confirm it has not.
    await page.waitForTimeout(900);
    await expect.poll(() => readPlayback(page)).toEqual(pausedAt);
  });

  test('step forward advances exactly one event from the start', async ({ page }) => {
    await page.goto('/playground');
    await expect.poll(() => readPlayback(page)).toEqual({ offset: 0, event: 1 });

    await page.getByRole('button', { name: 'Step forward to next event' }).click();

    await expect.poll(() => readPlayback(page)).toEqual({ offset: 1, event: 2 });
    // The inspector follows the playhead to that single next event.
    await expect(inspector(page).getByRole('heading', { name: 'Model invocation started.' })).toBeVisible();
  });
});
