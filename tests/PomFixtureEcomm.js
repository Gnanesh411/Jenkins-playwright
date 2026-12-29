import { test as base } from '@playwright/test';
import { HomePage } from '../POM/HomePage';
import { CartPage } from '../POM/CartPage';

export const test = base.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  }
});