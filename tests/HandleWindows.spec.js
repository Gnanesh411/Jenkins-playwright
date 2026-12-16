const {test, expect,chromium} = require('@playwright/test');

test('Handle Pages/Windows', async () => {
    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page1=await context.newPage()
    const page2=await context.newPage()
    const allPages=context.pages()
    console.log("Number of pages:", allPages.length)
    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle('OrangeHRM')
    await page2.goto('https://orangehrm.com/')
    await expect(page2).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')
})

test.only('Handle Pages/Windows 2', async () => {
    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page1=await context.newPage()
    const allPages=context.pages()
    console.log("Number of pages:", allPages.length)
    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle('OrangeHRM')
    const pagePromise=context.waitForEvent('page')
    page1.locator('//a[normalize-space()="OrangeHRM, Inc"]').click()
    const newPage=await pagePromise
    await expect(newPage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')
    await page1.waitForTimeout(2000)
    await newPage.waitForTimeout(2000)
    await browser.close()
})