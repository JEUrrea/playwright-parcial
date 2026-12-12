import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  // La aplicación es un sitio público: se da un margen mayor al de por defecto.
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: 'https://practicesoftwaretesting.com',
    // Toolshop identifica sus elementos con el atributo data-test.
    testIdAttribute: 'data-test',
    trace: 'on',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
