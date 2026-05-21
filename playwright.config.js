// @ts-check
// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 40 * 1000,

  expect: {
    timeout: 5000,
  },

  use: {
    browserName: 'chromium',
    headless: false, // optional (to see browser)
  },
});

