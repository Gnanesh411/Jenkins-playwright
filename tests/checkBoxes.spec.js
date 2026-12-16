import {test, expect} from '@playwright/test';

test('Handle Check boxes', async ({page}) => {
    await page.goto('https://qapracticehub.com/',{ waitUntil: 'domcontentloaded' })

    //Single Check box
    await page.getByTestId('nav-selection').click();
    await page.locator("//input[@id='skill-selenium' and @type='checkbox'] ").check();
    //await page.check('//input[@id="skill-selenium" and @type="checkbox"]');

    await expect(await page.locator("//input[@id='skill-selenium' and @type='checkbox']")).toBeChecked();
    await expect(await page.locator("//input[@id='skill-selenium' and @type='checkbox']").isChecked()).toBeTruthy();
    await expect(await page.locator("//input[@id='skill-playwright' and @type='checkbox']").isChecked()).toBeFalsy();

    const checkboxesLocators = ["//input[@id='skill-selenium' and @type='checkbox']",
        "//input[@id='skill-playwright' and @type='checkbox']",
        "//input[@id='skill-cypress' and @type='checkbox']"];

        for (const checkboxLocator of checkboxesLocators) {
            await page.locator(checkboxLocator).check();
            await expect(await page.locator(checkboxLocator)).toBeChecked();
        }
        await page.waitForTimeout(5000);
        for (const checkboxLocator of checkboxesLocators) {
            if(await page.locator(checkboxLocator).isChecked()){
                await page.locator(checkboxLocator).uncheck();
                await expect(await page.locator(checkboxLocator)).not.toBeChecked();
            }
        }

    await page.waitForTimeout(5000);
})