const {test, expect} = require('@playwright/test');

test('Handle Dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'domcontentloaded' });
    
    //Multiple ways to select an option from the dropdown
    //await page.locator('#country').selectOption({ label: 'India' });//label/visible text
    //await page.locator('#country').selectOption('India');//visible text
    //await page.locator('#country').selectOption({ value: 'uk' });//value means attribute value of the element
    //await page.locator('#country').selectOption({ index: 3 });//index means the position of the element in the dropdown list
    // await page.selectOption('#country', { label: 'India' });//label/visible text

    //Assertions
    //1) check number of options in the dropdown
    //const options = await page.locator('#country option').count();
    // const options = await page.locator('#country option')
    // console.log('Number of options in the dropdown: ' + await options.count());
    //expect(options).toBe(10); or below is another way to write the same assertion
    // await expect(options).toHaveCount(10);

    //2) check number of options in the dropdown - Approach 2
    // const options2 = await page.$$('#country option');
    // console.log('Number of options in the dropdown (Approach 2): ' + options2.length);
    // await expect(options2.length).toBe(10);

    //3) check presence of value in the dropdown
    // const content = await page.locator('#country').textContent();
    // await expect(content.includes('India')).toBeTruthy();

    //4) check presence of value in the dropdown - Approach 2 - using looping
    // const options = await page.locator('#country option');
    // const optionCount = await options.count();
    // let valueFound = false;
    // for (let i = 0; i < optionCount; i++) {
    //     const optionText = await options.nth(i).textContent();
    //     if (optionText.includes('India')) {
    //         valueFound = true;
    //         break;
    //     }
    // } // for particular value, we can use the above approach
    // await expect(valueFound).toBeTruthy();

    // const options = await page.$$('#country option');
    // let valueFound = false;

    // for(const option of options){
    //     const optionText = await option.textContent();
    //     // console.log('Option text: ' + optionText);
    //     if(optionText.includes('India')){
    //         console.log('India is present in the dropdown');
    //         valueFound = true;
    //         break;
    //     }
    // }
    // await expect(valueFound).toBeTruthy();

    //5) select option from the dropdown using a loop
    const options = await page.$$('#country option');
    for(const option of options)
    {
        let value = await option.textContent();
        if(value.includes('France'))
        {
            await page.selectOption("#country", { label: value.trim() });
            break;
        }
    }
    await page.waitForTimeout(5000);
})