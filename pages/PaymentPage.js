export class PaymentPage {
  constructor(page) {
    this.page = page;
    this.paymentPageHeading = '//h2[@id="payment"]';
  }

    async isPaymentHeadingVisible() {
    return this.page.locator(this.paymentPageHeading).isVisible();
  }
}