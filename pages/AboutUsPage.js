export class AboutUsPage {
  constructor(page) {
    this.page = page;
    this.title = 'About Us';
    this.heading = '//h1[text()="About Us"]';
    this.aboutUsContent = '//div[@class="three columns "]//a[normalize-space()="About Us"]';
  }

  async isHeadingVisible() {
    return this.page.locator(this.heading).isVisible();
  }

  async getHeadingText() {
    return this.page.locator(this.heading).textContent();
  }

    async isAboutUsContentVisible() {
    return this.page.locator(this.aboutUsContent).isVisible();
  }
}