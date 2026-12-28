import { defineConfig, devices } from '@playwright/test';

const port = 4329;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  timeout: 10_000,
  use: { ...devices['Desktop Chrome'], baseURL: `http://localhost:${port}` },
  webServer: {
    // --ignore-lock keeps this server in the foreground when another preview is running.
    command: `npm run build && npm run preview -- --ignore-lock --port ${port}`,
    url: `http://localhost:${port}`,
  },
});
