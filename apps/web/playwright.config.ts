import { defineConfig } from '@playwright/test';

const port = process.env.E2E_PORT ?? '3100';
const baseURL = `http://127.0.0.1:${port}`;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e',
  // The production build is a prerequisite: build before running the suite,
  // locally (`pnpm build`) and in CI (the Build step runs before this step).
  // The app is a static export (`output: 'export'`), so the suite runs
  // against a small built-ins-only static server over `out/` rather than
  // `next start`. It honours the PORT environment variable.
  webServer: {
    command: 'node e2e/static-server.mjs',
    env: { PORT: port },
    url: baseURL,
    // Safe to reuse a developer's already-running static server locally;
    // never reuse a stale server in CI.
    reuseExistingServer: !isCI,
    timeout: 120_000,
  },
  use: {
    baseURL,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  reporter: [['list'], ['html', { open: 'never' }]],
  retries: isCI ? 2 : 0,
  // Local runs default to 2 workers (10-way parallelism starves the single
  // production server and flakes timeouts); CI runs serially at 1.
  workers: isCI ? 1 : 2,
  forbidOnly: isCI,
  outputDir: 'test-results',
  projects: [
    {
      name: 'desktop',
      use: {
        browserName: 'chromium',
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: 'mobile',
      use: {
        browserName: 'chromium',
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
});
