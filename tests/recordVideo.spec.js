import {test,expect} from '@playwright/test'

test('Record video test', async({page})=>{
    await page.goto('https://www.demoblaze.com/index.html')
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator('//button[normalize-space()="Log in"]').click()
    await page.waitForTimeout(10000)
    await expect(page.locator('#logout2')).toBeVisible()
})