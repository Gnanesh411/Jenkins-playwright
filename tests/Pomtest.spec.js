import {test,expect} from '@playwright/test'
import {LoginPage} from '../Pages/LoginPage'
import {HomePage} from '../Pages/HomePage'
import {CartPage} from '../Pages/CartPage'

test('Pom Test',async({page})=>{

    /*/// with out POM //////
    await page.goto('https://www.demoblaze.com/index.html')
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator('//button[normalize-space()="Log in"]').click()
    */

    //Login page
    const loginPage = new LoginPage(page)
    await loginPage.gotoLoginPage()
    await loginPage.login('pavanol','test@123')
    await page.waitForTimeout(5000)

    //Home page
    const homePage = new HomePage(page)
    await homePage.addProductToCart('Samsung galaxy s6')
    await page.waitForTimeout(5000)
    await homePage.gotoCartPage()

    //Cart page
    const cartPage = new CartPage(page)
    await page.waitForTimeout(5000)
    const isProductAvailableInCart = await cartPage.checkProductInCart('Samsung galaxy s6')
    expect(isProductAvailableInCart).toBe(true)

})