import {test, expect} from '@playwright/test'

test("Handle Input Box test",async ({page})=>{
    //launch application
    await page.goto('https://qapracticehub.com/',{ waitUntil: 'domcontentloaded' })

    await page.getByTestId('nav-inputs').click();

    //input box - first name
    await expect(page.locator('#text-input')).toBeVisible()
    await expect(page.locator('#text-input')).toBeEmpty()
    await expect(page.locator('#text-input')).toBeEditable()
    await expect(page.locator('#text-input')).toBeEnabled()
    //await page.locator('#text-input').fill('Selenium')
    await page.fill('#text-input','Selenium')
    await page.waitForTimeout(5000)
})