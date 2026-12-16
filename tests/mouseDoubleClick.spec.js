import {test,expect} from '@playwright/test';

test("Handle mouse double click",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/",{ waitUntil: 'domcontentloaded' })

    const btnCOpy=await page.locator("//button[text()='Copy Text']")

    //double click
    await btnCOpy.dblclick()
    const f2=await page.locator('#field2')
    await expect(f2).toHaveValue('Hello World!')
    await page.waitForTimeout(5000)

})