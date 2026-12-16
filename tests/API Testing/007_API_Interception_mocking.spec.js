/* API Interception and Mocking Test 

https://demo.playwright.dev/api-mocking/
https://demo.playwright.dev/api-mocking/api/v1/fruits
*/

import { test, expect } from '@playwright/test';

test('Mocking API Response', async ({ page }) => {

    //step 1: Intercept the API URL pattern before navigating
    await page.route("**/api/v1/fruits", async (route) => {
        const fakeResponseJson = 
            [
                {name:'XYZ',id:1},
                {name:'ABC',id:2}
            ];
    //step 2:Fulfill the request with your mock data
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(fakeResponseJson) // converts JavaScript object to JSON string
        })
    });
    //step 3: Go to the page and verify the UI displays the mocked data
    await page.goto('https://demo.playwright.dev/api-mocking/');
    await expect(page.getByText('XYZ')).toBeVisible();
    await expect(page.getByText('ABC')).toBeVisible();
})

//Example 2: Modifying the Live API Response
//We Cannot modify the live API response directly in playwright
test('Modifying Live API Response', async ({ request }) => {
    const response = await request.get('https://demo.playwright.dev/api-mocking/api/v1/fruits')

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const fruits = await response.json();
    console.log(fruits);
})

//Example 3: Modify the live API response shown by the page
test('Modify a Live API Response', async ({ page }) => {
    test.setTimeout(30000);
    //step 1: Fetch the actual response from the server
    await page.route("**/api/v1/fruits", async (route) => {
        const response = await route.fetch({ method: 'GET', timeout: 25000 });
        const json = await response.json();
        console.log(json);
        json.push({ name: 'XYZ', id: 100 });
        console.log(json);
        await route.fulfill({
            response,
            json
        });
    });
    await page.goto('https://demo.playwright.dev/api-mocking/');
    await expect(page.getByText('XYZ')).toBeVisible({ timeout: 25000 });
});
//Example 4: Network Interception - Block specific image extensions
test.only('Block specific image extensions', async ({ page }) => {
    //block the images .png and .jpg and .jpeg gif svg webp
    await page.route("**/*.{png,jpg,jpeg,gif,svg,webp}", async (route) => {
        console.log("Blocked Image URL: " + route.request().url());
        await route.abort();
    });
    await page.goto("https://demoblaze.com");
    //await page.reload();
})