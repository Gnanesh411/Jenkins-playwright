const {test,expect} = require('@playwright/test')

let page;
test.beforeEach(async({browser})=>{
    page=await browser.newPage()
    //Login
    await page.goto("https://demoblaze.com/index.html")
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator('//button[normalize-space()="Log in"]').click()
})
test.afterEach(async()=>{
    await page.locator('#logout2').click()
    await page.waitForTimeout(3000)
});
test('Home Page No of products Test', async () => {
  const products = page.locator('#tbodyid .hrefch')
  await expect(products).toHaveCount(9);
});
test("Add Product to Cart Test",async ()=>{
    //Add Cart
    await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click()
    await page.locator('//a[normalize-space()="Add to cart"]').click()

    page.on('dialog',async dialog=>{
        expect(dialog.message()).toContain('Product added.')
        await dialog.accept()
    })
});