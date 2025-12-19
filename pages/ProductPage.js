export class ProductPage {
  constructor(page) {
    this.page = page;
    this.productTitle = '//h1[text()="Grey jacket"]';
    this.addToCartButton = '//input[@value="Add to Cart"]';
    this.cartIcon = '//span[text()="(1)"]';
    this.mycart = '//a[text()="My Cart "]';
    this.cartItem = '//*[@id="drawer"]/div/form/div[1]/div[1]/img';
    this.checkoutButton = '//a[text()="Check Out"]';
    //add a locator for product price //span[@class='product-price'] and name it productPrice
    this.productPrice = '//span[@class="product-price"]';
  }

  async getProductTitle() {
    return this.page.locator(this.productTitle).innerText();
  }

  async addToCart() {
    await this.page.locator(this.addToCartButton).click();
  }

  async goToCart() {
    await this.page.locator(this.cartIcon).click();
  }

  async cartvaluechanged() {
    return this.page.locator(this.cartIcon).isVisible();
  }

  async clickMyCart() {
    await this.page.locator(this.mycart).first().click();
  }

  async isCartItemVisible() {
    return this.page.locator(this.cartItem).isVisible();
  }

  async clickCheckout() {
    await this.page.locator(this.checkoutButton).click();
  }

  //write a function to get product price
  async getProductPrice() {
    return this.page.locator(this.productPrice).innerText();
  }
}