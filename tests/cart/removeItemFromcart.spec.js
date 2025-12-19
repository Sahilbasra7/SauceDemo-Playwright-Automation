import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/homePage.js';
import { ProductPage } from '../../pages/ProductPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';


test('TC_04 - Open product and add to cart and Remove product', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Open home page
  await homePage.open();

  // Open any product
  await homePage.openAnyProduct();

  // Capture product name
  const productName = await productPage.getProductTitle();

  // Add to cart
  await productPage.addToCart();

  //wait for cart icon to update
  await page.waitForTimeout(2000);

  await productPage.clickCheckout();

  await checkoutPage.removeItemFromCart();

  expect(await checkoutPage.isEmptyCartMessageVisible()).toBeTruthy();

  await page.waitForTimeout(2000);


});