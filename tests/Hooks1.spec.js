const {test,expect} = require('@playwright/test')

test("Home Page Test",async ({page})=>{
    //Login
    await page.goto("https://demoblaze.com/index.html")
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator('//button[normalize-space()="Log in"]').click()

    //Home Page
    const prods=await page.$$('.hrefch')
    await expect(prods).toHaveLength(9)

    //Logout
    await page.locator('#logout2').click()

})

test.only("Add Product to Cart Test",async ({page})=>{
    //Login
    await page.goto("https://demoblaze.com/index.html")
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator('//button[normalize-space()="Log in"]').click()

    //Add Cart
    await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click()
    await page.locator('//a[normalize-space()="Add to cart"]')

    page.on('dialog',async dialog=>{
        expect(dialog.message()).toContain('Product added.')
        await dialog.accept()
    })

    //Logout
    await page.locator('#logout2').click()


})