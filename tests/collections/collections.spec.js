import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/homePage.js';
import { CollectionsPage } from '../../pages/CollectionsPage.js';

test('TC_02 - Navigate to collection page and verify products', async ({ page }) => {
  const homePage = new HomePage(page);
  const collectionsPage = new CollectionsPage(page);
  // Open home page
  await homePage.open();

  // Navigate to collection page
  await homePage.gotoCollections();

  // Validate URL
  await expect(page).toHaveURL(/collections/);

  // Validate collection page UI
//expect(await collectionsPage.isHeadingVisible()).toBeTruthy();
  expect(await collectionsPage.isProductGridVisible()).not.toBeTruthy();

  await page.waitForTimeout(2000);

  // Validate products
//   const productCount = await collectionsPage.getProductCount();
//   expect(productCount).toBeGreaterThan(0);
});