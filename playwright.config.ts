import { defineConfig } from '@playwright/test';

// Tests run against the production build served by `vite preview`.
// The live InfinityFree site blocks automated clients (anti-bot protection),
// so deployed-site checks are manual (see docs/04_test_plan.md).
export default defineConfig({
  testDir: 'tests',
  reporter: [['list'], ['json', { outputFile: 'evidence/tests/results.json' }]],
  use: {
    baseURL: 'http://localhost:4180',
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  },
  webServer: {
    command: 'npm run build && npx vite preview --port 4180 --strictPort',
    url: 'http://localhost:4180/en',
    reuseExistingServer: false,
  },
});
