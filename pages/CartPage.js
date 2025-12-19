export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItem = '.cart__items .cart-item';
    this.cartItemTitle = '.cart__items .cart-item__name';
  }

  async isProductVisibleInCart() {
    return this.page.locator(this.cartItem).first().isVisible();
  }

  async getCartItemTitle() {
    return this.page.locator(this.cartItemTitle).first().innerText();
  }
}