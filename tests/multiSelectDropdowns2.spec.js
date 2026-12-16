const {test, expect} = require('@playwright/test');

test('Handle Multi-Select Dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'domcontentloaded' });

    //Select multiple options from the dropdown
    // await page.selectOption('#colors', ['Blue', 'Red', 'Yellow']);

    //Assertions
    //1) check number of options in the dropdown
    // const optionCount = await page.locator('#colors option');
    // await expect(optionCount).toHaveCount(7);

    //2)check number of options in the dropdown using JS array
    // const options = await page.$$('#colors option');
    // console.log('Number of options in the dropdown: ' + options.length);
    // await expect(options.length).toBe(7);

    //3) check presence of value in the dropdown
    const content = await page.locator('#colors').textContent();
    //await expect(content.includes('Red')).toBeTruthy();
    await expect(content.includes('Black')).toBeFalsy();

    await page.waitForTimeout(2000);
})