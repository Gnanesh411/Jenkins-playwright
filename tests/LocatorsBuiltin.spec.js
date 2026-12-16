import {test,expect} from "@playwright/test";
// const {test,expect}=require('@playwright/test')

test('Built-in Locators',async ({page}, testInfo)=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',{ waitUntil: 'domcontentloaded' })

    //getByAltText()
    const logo=page.getByAltText('company-branding')
    await expect(logo).toBeAttached()

    //getByPlaceholder()
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')

    //getByRole()
    await page.getByRole('button',{type:'submit'}).click()

    //getByText()
    //const name=page.getByText('Time at Work')
    const name = await page.locator('//p[@class="oxd-userdropdown-name"]').textContent()
    await expect(await page.getByText(name)).toBeVisible()  

    await page.screenshot({
        path: testInfo.outputPath('preemployee-details.png'),
        fullPage: true
    });
    
    await page.getByText('My Info').click()
    await page.waitForURL(/\/pim\/viewPersonalDetails/)

    const firstName = page.locator('input[name="firstName"]')
    const middleName = page.locator('input[name="middleName"]')
    const lastName = page.locator('input[name="lastName"]')

    await expect(firstName).toBeVisible()
    await expect(middleName).toBeVisible()
    await expect(lastName).toBeVisible()
    await page.locator('.oxd-form-loader').waitFor({ state: 'hidden' })

    await firstName.fill('Alex')
    await middleName.fill('J')
    await lastName.fill('Smith')

    await expect(firstName).toHaveValue('Alex')
    await expect(middleName).toHaveValue('J')
    await expect(lastName).toHaveValue('Smith')

    await page.screenshot({
        path: testInfo.outputPath('employee-details.png'),
        fullPage: true
    });

})