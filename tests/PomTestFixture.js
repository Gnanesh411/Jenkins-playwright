import { test as base } from '@playwright/test';
import dotenv from 'dotenv';
import { HomePage } from '../Pages/HomePage';
import { CartPage } from '../Pages/CartPage';
import { LoginPage } from '../Pages/LoginPage';

dotenv.config();

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  authenticatedPage: async ({ page, loginPage }, use) => {
    const username = process.env.DEMOBLAZE_USERNAME;
    const password = process.env.DEMOBLAZE_PASSWORD;
    if (!username || !password) {
      throw new Error('Set DEMOBLAZE_USERNAME and DEMOBLAZE_PASSWORD in your .env file.');
    }

    await loginPage.gotoLoginPage();
    await loginPage.login(username, password);
    await use(page);
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  }
});
