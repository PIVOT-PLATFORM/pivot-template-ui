import { test, expect } from '@playwright/test';

test.describe('{Module} Home', () => {
  test('loads the home page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/{Module}/i);
  });
});
