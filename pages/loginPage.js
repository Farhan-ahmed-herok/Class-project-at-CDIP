import BasePage from './basePage.js';

export default class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.username = page.locator('input[name="user-name"]');
    this.password = page.locator('input[name="password"]');
    this.submitBtn = page.locator('#login-button');
  }

  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.submitBtn.click();
  }
}
