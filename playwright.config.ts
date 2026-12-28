import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { DEMO_SITE_URL } from './demo-site/config';

const baseURL = process.env.BASE_URL ?? DEMO_SITE_URL;

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['src/steps/**/*.ts', 'src/fixtures/index.ts'],
});

export default defineConfig({
  testDir,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer:
    baseURL === DEMO_SITE_URL
      ? {
          command: 'npm run demo-site',
          url: DEMO_SITE_URL,
          reuseExistingServer: !process.env.CI,
        }
      : undefined,
});
