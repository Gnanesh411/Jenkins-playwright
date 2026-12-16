import {test, expect} from '@playwright/test';
import { HomePage } from '../POM/HomePage';
import { CartPage } from '../POM/CartPage';

test('E-commerce site test', async ({ page }) => {
  // Navigate to the e-commerce site
  const hp = new HomePage(page);
  await hp.navigateToHomePage();
  await hp.getProductList('Laptop Pro');

  const cp = new CartPage(page);
  await cp.navigateToCart();
  const isProductInCart = await cp.checkProductInCart('Laptop Pro');
  expect(isProductInCart).toBe(true);
})