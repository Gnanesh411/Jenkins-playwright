const {test,expect} = require('@playwright/test')

test("Keyboard actions", async ({page})=>{
    await page.goto("https://gotranscript.com/text-compare")

    //await page.locator('name="text1"',"welcome")
    await page.type('[name="text1"]',"welcome")

    //cntrl + A - select the text
    await page.keyboard.press('Control+A')

    //cntrl+c - Copy the text
    await page.keyboard.press('Control+C')

    //Tab
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')//release the key


    //cntrl+V - paste the text
    await page.keyboard.press('Control+V')

    await page.waitForTimeout(2000)


})