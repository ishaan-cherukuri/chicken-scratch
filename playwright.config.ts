import { defineConfig, devices } from '@playwright/test'

// LIVE=https://... runs the same checks against a deployed copy.
const live = process.env.LIVE

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 4,
  timeout: 15_000,
  maxFailures: 4,
  reporter: 'line',
  use: { actionTimeout: 4_000, baseURL: live ?? 'http://localhost:4391' },
  webServer: live ? undefined : { command: 'npm run preview -- --port 4391 --strictPort', port: 4391, reuseExistingServer: false },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'phone', use: devices['iPhone 13'] },
  ],
})
