import { expect } from '@playwright/test';
import { test } from './PomFixture';

test('E-commerce site test', async ({ homePage, cartPage }) => {
  // Navigate to the e-commerce site
  await homePage.navigateToHomePage();
  await homePage.getProductList('Laptop Pro');

  await cartPage.navigateToCart();
  const isProductInCart = await cartPage.checkProductInCart('Laptop Pro');
  expect(isProductInCart).toBe(true);
});