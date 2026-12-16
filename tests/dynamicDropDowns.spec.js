const {test,expect} = require( '@playwright/test')

test("Select dynamic dropdowns",async({page})=>{
    // test.slow()
    await page.goto("https://yatra.com")
    const departFrom = page.locator("#input-with-icon-adornment")
    await departFrom.clear({delay:1000})
    await departFrom.pressSequentially('New',{delay:1000})
    await page.locator(".MuiBox-root.css-134xwrj").getByRole("listitem")
    .filter({hasText:'New York (JFK)'}).click()

})