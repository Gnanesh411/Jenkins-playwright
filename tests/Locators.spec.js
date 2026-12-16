import {test,expect} from "@playwright/test";
//const {test,expect} = require('@playwright/test');

test('Locators',async ({page})=>{

   await page.goto('https://www.demoblaze.com/index.html')

   

   //click on login button - property
   //await page.locator('id=login2').click();
   await page.click('id=login2')
   
   //provide username - css
   //await page.locator('#loginusername').fill('pavanol')
   await page.fill('#loginusername','pavanol')
   //await page.type('#loginusername')

   //provide password - css
   await page.fill('#loginpassword','test@123')

   //click on login button - xpath
   await page.click("//button[text()='Log in']")

   //Verify logout link is present or not - xpath
   const logoutlink=await page.locator("//a[text()='Log out']")

   await expect(logoutlink).toBeVisible()
   

})