const {test, expect} = require('@playwright/test');

test.skip('Alert with ok button', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    //Enable the dialog event listener before triggering the alert // dialog window handler
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
    })

    await page.locator('//button[normalize-space()="Simple Alert"]').click();
    await page.waitForTimeout(5000);


})

test.skip('Confirmation Alert', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    //Enable the dialog event listener before triggering the alert // dialog window handler
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept();//close by using ok button
        //await dialog.dismiss();//close by using cancel button
    })
    await page.locator('//button[normalize-space()="Confirmation Alert"]').click();
    await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed OK!');
    await page.waitForTimeout(5000);

})
test('Prompt Dialog', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    //Enable the dialog event listener before triggering the alert // dialog window handler
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter'); // validate default value
        await dialog.accept('John Doe'); // close by using ok button
        //await dialog.dismiss();//close by using cancel button
    })
    await page.locator('//button[normalize-space()="Prompt Alert"]').click();
    await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello John Doe! How are you today?');
    await page.waitForTimeout(5000);

})