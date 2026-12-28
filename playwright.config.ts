import { defineConfig, devices } from '@playwright/test';

const PORT = 4331;

/** Browser tests run against the built site: `npm run build` first. */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env['CI']),
  retries: 0,
  workers: 2,
  reporter: 'list',
  use: { baseURL: `http://localhost:${String(PORT)}/website/` },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npx astro preview --port ${String(PORT)}`,
    url: `http://localhost:${String(PORT)}/website/en/`,
    reuseExistingServer: false,
  },
});
