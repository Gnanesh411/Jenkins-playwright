const {test, expect} = require('@playwright/test');

test('should handle frames correctly', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/', { waitUntil: 'load' });

    //total frames on the page
    const allFrames = page.frames();
    console.log("Total frames on the page:", allFrames.length);

    //approach 1: using name or url
    // const frame1 = page.frame({ url: /\/frame_1$/ });
    // await frame1.locator('[name="mytext1"]').fill('Hello');

    //approach 2: using frame locator
    const frame1 = page.frameLocator("frame[src='frame_1.html']");
    await frame1.locator('[name="mytext1"]').fill('Hello');

})