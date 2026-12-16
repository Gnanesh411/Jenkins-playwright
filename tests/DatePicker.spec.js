const {test,expect} = require('@playwright/test')

test('handle date picker',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    // await page.fill('#datepicker','10/09/2026')
    //date picker
    const year="2026"
    const month="November"
    const date = "22"

    await page.click('#datepicker') //open calender
    while(true){
        const currentYear = await page.locator('.ui-datepicker-year').textContent()
        const currentMonth = await page.locator('.ui-datepicker-month').textContent()

        if(currentYear == year && currentMonth == month){
            break;
        }
        await page.locator('[title="Next"]').click() //Next
        //await page.locator('[title="Prev"]').click()
    }
    //date selection using loop
    const dates=await page.$$("//a[@class='ui-state-default']")
    /*for(const dt of dates){
        if(await dt.textContent()==date){
            await dt.click()
            break
        }
    }*/
    //date selection - with out loop - direct selection
    await page.click(`//a[@class='ui-state-default'][text()='${date}']`)
    await page.waitForTimeout(6000)

})