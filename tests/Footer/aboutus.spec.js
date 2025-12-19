import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/homePage.js';
import { AboutUsPage } from '../../pages/AboutUsPage.js';

test('TC_05 - Validate Homepage - About Us', async ({ page }) => {
  const homePage = new HomePage(page);
  const aboutUsPage = new AboutUsPage(page);

  // Open home page
  await homePage.open();

  await page.waitForTimeout(2000);

  //navigate to About Us page
  await homePage.navigateToAboutUs();
 
  // Validate About Us page heading is visible
  expect(await aboutUsPage.isHeadingVisible()).toBeTruthy();

    // Validate About Us page content is visible
  expect(await aboutUsPage.isAboutUsContentVisible()).toBeTruthy();

  await page.waitForTimeout(2000);

}); 