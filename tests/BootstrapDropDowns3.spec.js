const {test, expect} = require('@playwright/test');

test('Handle Dropdown', async ({ page }) => {
    await page.goto('https://seleniumpractise.blogspot.com/2016/08/bootstrap-dropdown-example-for-selenium.html', { waitUntil: 'domcontentloaded' });
    await page.locator('.btn').click();//click on the dropdown

    //1
    // const menuItems = await page.locator("ul>li a[role='menuitem']");
    // await expect(menuItems).toHaveCount(4);

    //2
    // const menuItems = await page.$$("ul>li a[role='menuitem']")
    // await expect(menuItems.length).toBe(4);

    //3 select options from the dropdown
    // const menuItems = await page.$$("ul>li a[role='menuitem']")
    // for(let menuItem of menuItems){
    //     const menuItemText = await menuItem.textContent();
    //     console.log('Menu item text: ' + menuItemText);
    //     if(menuItemText.includes('HTML') || menuItemText.includes('CSS')){
    //         await menuItem.click();
    //         break;
    //     }
    // }

    //De Select
    const menuItems = await page.$$("ul>li a[role='menuitem']")
    for(let menuItem of menuItems){
        const menuItemText = await menuItem.textContent();
        console.log('Menu item text: ' + menuItemText);
        if(menuItemText.includes('HTML') || menuItemText.includes('CSS')){
            await menuItem.click();
            break;
        }
    }


    await page.waitForTimeout(5000);
})