import {test, expect} from '@playwright/test';

test('Hidden dropdowns should be visible on hover', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await page.locator("//span[normalize-space()='PIM']").click();
    await page.locator("(//div[text()='-- Select --'])[2]").click();
    await page.waitForTimeout(2000);
    const options = await page.$$('//div[@role="option"]//span');
    let valueFound = false;
    for (let option of options) {
        const jobTitle = await option.textContent();
        //console.log(jobTitle);
        if (jobTitle.includes('Software Engineer')) {
            //await option.click();
            valueFound = true;
            break;
        }
        //await expect(jobTitle).toHaveText('Software Engineer');
    }
    await expect(valueFound).toBeTruthy();
    await page.waitForTimeout(3000);
})