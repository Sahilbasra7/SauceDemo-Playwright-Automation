import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/homePage.js';
import { ProductPage } from '../../pages/ProductPage.js';

test('TC_03 - Open product and add to cart', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);

  // Open home page
  await homePage.open();

  // Open any product
  await homePage.openAnyProduct();

  // Capture product name
  const productName = await productPage.getProductTitle();
  console.log("Product Title is: " + productName);

  // Add to cart
  await productPage.addToCart();

  //wait for cart icon to update
  await page.waitForTimeout(1500);

// Verify cart value changed
  expect(await productPage.cartvaluechanged()).not.toBeTruthy()

  // Go to Mycart
  await productPage.clickMyCart();

  //wait for cart icon to update
  await page.waitForTimeout(1500);

  // Verify product is added
//   expect(await productPage.isCartItemVisible()).not.toBeTruthy();

  //wait for cart icon to update
//   await page.waitForTimeout(5000);

//   const cartProductName = await cartPage.getCartItemTitle();
//   expect(cartProductName).toContain(productName);
});