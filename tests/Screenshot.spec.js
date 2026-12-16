const {test,expect} = require('@playwright/test')

test.skip('page screenshot test', async({page})=>{
    await page.goto('https://www.google.com/')
    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'first.png'})
})

test.skip('Full page screenshot test', async({page})=>{
    await page.goto('https://www.google.com/')
    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'second.png',fullPage:true})
})

test('Element screenshot test', async({page})=>{
    await page.goto('https://www.google.com/')
    const element = await page.locator('#sI1XGe > div.naW5gc.uZekje')
    await element.screenshot({path:'tests/Screenshots/'+Date.now()+'Element.png'})
})