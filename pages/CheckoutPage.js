export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.checkoutPageHeading = '//h1[text()="My Cart"]';
    this.finalCheckoutButton = '//input[@value="Check Out"]';
    this.removeItemButton = '//a[normalize-space()="x"]';
    this.emptyCartMessage = '//p[text()="It appears that your cart is currently empty! "]';
    this.paymentCheckoutButton = '//input[@id="checkout"]';   
  }

  async isHeadingVisible() {
    return this.page.locator(this.checkoutPageHeading).isVisible();
  } 

  async clickFinalCheckout() {
    await this.page.locator(this.finalCheckoutButton).second().click();
  }

  async removeItemFromCart() {
    await this.page.locator(this.removeItemButton).waitFor({ state: 'visible', timeout: 10000 });
    await this.page.locator(this.removeItemButton).click();
  }

async isEmptyCartMessageVisible() {
    return this.page.locator(this.emptyCartMessage).isVisible();
  }

async clickPaymentCheckout() {
    await this.page.locator(this.paymentCheckoutButton).click();
  }
}