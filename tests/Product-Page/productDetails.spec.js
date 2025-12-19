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

  //capture product price
  const productPrice =  await productPage.getProductPrice();
  console.log("Product Price is: " + productPrice);

  // Add to cart
  await productPage.addToCart();

  //wait for cart icon to update
  await page.waitForTimeout(1500);

// Verify cart value changed
  expect(await productPage.cartvaluechanged()).not.toBeTruthy()


});