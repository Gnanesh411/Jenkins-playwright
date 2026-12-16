const {test,expect} = require("@playwright/test")

test("Handle Mouse Hover",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/",{ waitUntil: 'domcontentloaded' })

    const desktops = await page.locator("//button[normalize-space()='Point Me']")
    const macbook = await page.locator("//a[normalize-space()='Mobiles']")


    await desktops.hover()
    await expect(macbook).toBeVisible()
    await macbook.hover()

    await page.waitForTimeout(5000)

})