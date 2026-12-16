const {test,expect} = require("@playwright/test")

test("web table handling",async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table = await page.locator('#productTable')

    //total number of rows and columns
    const columns=await table.locator('thead tr th')
    console.log("number of colomuns:",await columns.count())

    const rows=await table.locator('tbody tr')
    console.log("number of rows:",await rows.count())

    expect(await columns.count()).toBe(4)
    expect(await rows.count()).toBe(5)

    //2)select check box for product 4
    // const matchedRow=rows.filter({
    //     has: page.locator('td'),
    //     hasText: 'Smartwatch'
    // })
    // await matchedRow.locator('input').check()

    //3) select multiple options by reusable function in the JS
    // await selectProduct(rows,page,'Laptop')
    // await selectProduct(rows,page,'Smartwatch')
    // await selectProduct(rows,page,'Tablet')

    //4)print all product details using loop
    /*for(let i=0;i<await rows.count();i++){
        const row = rows.nth(i);
        const tds=row.locator('td')
        for(let j=0;j<await tds.count()-1;j++){
            console.log(await tds.nth(j).textContent())
        }
    }*/

    //5) read data from all the pages in the table
    const pages=await page.locator('.pagination li a')
    console.log('pages in the table:',await pages.count())
    for(let p=0;p<await pages.count();p++)
    {
        if(p>0)
        {
            await pages.nth(p).click()
        }
        for(let i=0;i<await rows.count();i++)
        {
            const row = rows.nth(i);
            const tds=row.locator('td')
            for(let j=0;j<await tds.count()-1;j++)
            {
                console.log(await tds.nth(j).textContent())
            }
        }
        await page.waitForTimeout(4000)
    }
    await page.waitForTimeout(4000)
})

async function selectProduct(rows,page,name){

    const matchedRow = rows.filter({
        has:page.locator('td'),
        hasText:name
    })
    await matchedRow.locator('input').check()
}