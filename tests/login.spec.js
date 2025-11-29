import { test, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage.js';
import LogoutPage from '../pages/logoutPage.js';
import ProductPage from '../pages/productPage.js';

test('login, land on dashboard, then logout', async ({ page }) => {
  const login_page_object = new LoginPage(page); // Login Page Object Create
  const logout_page_object = new LogoutPage(page);
  const product_page_object = new ProductPage(page);

  // Step 1: Go to login page
  await page.goto('https://www.saucedemo.com');

  // Step 2: Perform login
  await login_page_object.login('standard_user', 'secret_sauce');

  await product_page_object.addToCart('CDIP', 'Student', '5623');

  // Step 3: Verify we reached dashboard (or PIM)
  // await expect(page).toHaveURL(/dashboard|pim/);

  // Step 4: Perform logout
  await logout_page_object.logout();

  // Step 5: Verify we are back on the login page
  // await expect(page).toHaveURL(/auth\/login/);
});