import {test,expect} from "@playwright/test";

test('locate multiple elemnts',async ({page})=>{


    await page.goto('https://www.demoblaze.com/index.html')

    /*const links=await page.$$('a');
    
    for(const link of links)
    {
        const linkText=await link.textContent();
        console.log(linkText);
    }*/
    await page.waitForSelector("//div[@id='tbodyid']//div//h4//a")
    const products = await page.$$("//div[@id='tbodyid']//div//h4//a")
    //await products.first().waitFor();// this is for normal for loop
    for(const prod of products)
    {
        const prodcutName=await prod.textContent();
        console.log(prodcutName);
    }


})