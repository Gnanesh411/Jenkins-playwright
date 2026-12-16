const {test, expect} = require('@playwright/test');

test("Handle Radio Buttons test",async ({page})=>{
    //launch application
    await page.goto('https://qapracticehub.com/',{ waitUntil: 'domcontentloaded' })
    await page.getByTestId('nav-selection').click();

    //radio buttons
    await page.locator('#gender-male').check();//male
    // await page.check('#gender-male');
    await expect(await page.locator('#gender-male')).toBeChecked();
    await expect(await page.locator('#gender-male').isChecked()).toBeTruthy();//male

    await expect(await page.locator('#gender-female').isChecked()).toBeFalsy();//female

    await page.waitForTimeout(5000);//pausing for 5 seconds to see the result of radio button selection

})