import { expect } from '@playwright/test'
import { test } from './PomTestFixture'

test('Pom Test', async ({ authenticatedPage, homePage, cartPage }) => {

    /*/// with out POM //////
    await page.goto('https://www.demoblaze.com/index.html')
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator('//button[normalize-space()="Log in"]').click()
    */
    //Login Page
    await authenticatedPage.waitForTimeout(5000)
    //Home page
    await homePage.addProductToCart('Samsung galaxy s6')
    await authenticatedPage.waitForTimeout(5000)
    await homePage.gotoCartPage()

    //Cart page
    await authenticatedPage.waitForTimeout(5000)
    const isProductAvailableInCart = await cartPage.checkProductInCart('Samsung galaxy s6')
    expect(isProductAvailableInCart).toBe(true)
})