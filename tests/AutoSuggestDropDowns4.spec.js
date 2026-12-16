const {test, expect} = require('@playwright/test');

test('AutoSuggestDropDowns4', async ({ page }) => {
    await page.goto('https://redbus.in/');
    await page.locator('#srcinput').fill('Delhi');
    
    await page.waitForSelector('//div[contains(@class,"suggestion-item")]//div[@role="heading"]');
   

    const fromCities = await page.$$('//div[contains(@class,"suggestion-item")]//div[@role="heading"]');

    for(let option of fromCities){
        const cityName = await option.textContent();
        //console.log(cityName);
        if(cityName.trim() === 'Palasa'){
            await option.click();
            break;
        }
    }

    await page.waitForTimeout(5000);



})