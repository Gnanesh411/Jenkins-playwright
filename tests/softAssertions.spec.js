import {test, expect} from '@playwright/test'
//const {test,expect} = require('@playwright/test');

test("soft assertions test",async ({page})=>{
    //launch application
    await page.goto('https://www.demoblaze.com/index.html')

    //Hard assertion
    // await expect(page).toHaveURL('https://www.demoblaze.com/index.html1') //This will fail and stop the execution of the test
    // await expect(page).toHaveTitle('STORE') //This will not be executed
    // await expect(await page.locator('.navbar-brand')).toBeVisible() //This will not be executed

    //Soft assertion
    await expect.soft(page).toHaveURL('https://www.demoblaze.com/index.html1') //This will fail but the execution of the test will continue
    await expect.soft(page).toHaveTitle('STORE') //This will be executed
    await expect.soft(await page.locator('.navbar-brand')).toBeVisible() //This will be executed



})