import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

export default defineConfig({
  // seed.spec.ts lives at the root; generated tests go under ./tests
  testDir: '.',
  testMatch: ['seed.spec.ts', 'tests/**/*.spec.ts'],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
  use: {
    baseURL: env.baseURL,
    // Full-page screenshot and trace are attached to failed tests in the HTML report.
    screenshot: { mode: 'only-on-failure', fullPage: true },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      // Uses the installed, signed Microsoft Edge: Windows Smart App Control
      // blocks Playwright's downloaded Chromium build on this machine.
      name: 'msedge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
  ],
});
