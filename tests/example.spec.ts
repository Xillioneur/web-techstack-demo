import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('LuminaTasks PWA accessibility checks', () => {
  test('should have no accessibility violations on the home page', async ({ page }) => {
    await page.goto('/'); 
    await injectAxe(page);
    await checkA11y(page, undefined, {
      axeOptions: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'best-practice'],
        },
      },
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });
});

test('has title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/LuminaTasks/);
});
