import BasePage from './basePage.js';

export default class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstProduct = page.locator('#add-to-cart-sauce-labs-backpack');

    this.secondProduct = page.locator('#add-to-cart-sauce-labs-fleece-jacket');

    this.productCart = page.locator('[data-test="shopping-cart-link"]');

    this.removeProduct = page.locator('#remove-sauce-labs-backpack');

    this.checkoutBtn = page.locator('#checkout');

    this.firstNameInput = page.locator('#first-name');

    this.lastNameInput = page.locator('#last-name');

    this.postalCodeInput = page.locator('#postal-code');

    this.continueBtn = page.locator('#continue');

    this.finishBtn = page.locator('#finish');
  }

  async addToCart(fName, lName, pCode) {
    await this.firstProduct.click();
    await this.secondProduct.click();
    await this.productCart.click();
    await this.removeProduct.click();
    await this.checkoutBtn.click();
    await this.firstNameInput.fill(fName);
    await this.lastNameInput.fill(lName);
    await this.postalCodeInput.fill(pCode);
    await this.continueBtn.click();
    await this.finishBtn.click();

  }
}