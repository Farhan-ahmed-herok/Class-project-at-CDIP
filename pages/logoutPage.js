import BasePage from './basePage.js';

export default class LogoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.profileMenu = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async logout() {
    await this.profileMenu.click();                        // open dropdown
    await this.logoutLink.waitFor({ state: 'visible' });   // wait for visibility
    await this.logoutLink.click();                         // click logout
  }
}