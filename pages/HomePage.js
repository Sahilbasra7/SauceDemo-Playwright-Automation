export class HomePage {
  constructor(page) {
    this.page = page;
    this.logo = 'img[alt="Sauce Demo"]';
    this.productGrid = '//div[@id="main"]';
    this.collections = '//a[text()="Catalog"]';
    this.item = 'img[alt="Grey jacket"]';
    this.aboutUsLink = '//section[@class="upper"]//a[normalize-space()="About Us"]';
  }

  async open() {
    await this.page.goto('/');
  }

  async isLogoVisible() {
    return this.page.getByAltText('Sauce Demo').isVisible();
  }

  async gotoCollections() {
    await this.page.locator(this.collections).click();
  }

  async openAnyProduct() {
    await this.page.getByAltText('Grey jacket').click();
}
  async navigateToAboutUs() {
    await this.page.locator(this.aboutUsLink).click();
  }
}