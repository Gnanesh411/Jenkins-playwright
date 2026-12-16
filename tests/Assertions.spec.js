//import {text,expect} from "@playwright/test"
const {test,expect} = require('@playwright/test');

test("assertions test",async ({page})=>{
    //launch application
    await page.goto('https://demo.nopcommerce.com/register')

    //1)expect(page).toHaveURL('')----page has URL
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register')
    //2)expect(page).toHaveTitle()-----page has title
    console.log(await page.title())
    await expect(page).toHaveTitle('nopCommerce demo store. Register')

    //3)expect(locator).toBeVisible()----Element is visible
    const logoElement=await page.locator('.header-logo')
    await expect(logoElement).toBeVisible()

    //4)expect(locator).toBeEnabled()----Control is enabled
    const searchBox=await page.locator('#small-searchterms')
    await expect(searchBox).toBeEnabled()

    //5)expect(locator).toBeDisabled()----Control is disabled
    const loginButton=await page.locator('button[type="submit"]')
    await expect(loginButton).toBeDisabled()

    //6)expect(locator).toBeChecked()----Radio button is selected or not
    const maleRadioButton=await page.locator('#gender-male')
    await maleRadioButton.click() //select the radio button
    await expect(maleRadioButton).toBeChecked()

    //Checkbox is selected or not
    const newsletterCheckbox=await page.locator('#Newsletter')
    await expect(newsletterCheckbox).toBeChecked()

    //7)expect(locator).toHaveAttribute()----Element has attribute or not
    const registerButton=await page.locator('#register-button')
    await expect(registerButton).toHaveAttribute('type','submit')

    //8)expect(locator).toHaveText()----Element matches the text
    const registerText=await page.locator('.page-title h1')
    await expect(registerText).toHaveText('Register') //Full text

    //9)expect(locator).toContainText()----Element contains the text
    await expect(registerText).toContainText('Reg') //partial text

    //10)expect(locator).toHaveValue()----Input has a value
    const firstName=await page.locator('#FirstName')
    await firstName.fill('John')
    await expect(firstName).toHaveValue('John')

    //11)expect(locator).toHaveCount()----List of elements has given length
    const genderRadioButtons=await page.locator('input[name="Gender"]')
    await expect(genderRadioButtons).toHaveCount(2)

    


})