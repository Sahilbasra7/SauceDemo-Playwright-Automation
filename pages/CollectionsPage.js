export class CollectionsPage {
  constructor(page) {
    this.page = page;
    this.pageHeading = '//a[text()="Products"]';
    this.productGrid = '.twelve columns offset-by-one';
  }

  async isHeadingVisible() {
    return this.page.locator(this.pageHeading).isVisible();
  }

  async isProductGridVisible() {
    return this.page.locator(this.productGrid).isVisible();
  }

}