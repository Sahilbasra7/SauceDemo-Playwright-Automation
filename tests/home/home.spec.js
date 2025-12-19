import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/homePage.js';

test('TC_01 - Validate Sauce-Demo Home Page', async ({ page }) => {
  const homePage = new HomePage(page);

  // Open home page
  await homePage.open();

  // Validate page title
  await expect(page).toHaveTitle(/Sauce Demo/i);

  // Validate logo
  expect(await homePage.isLogoVisible()).toBeTruthy();

  await page.waitForTimeout(2000);

}); 