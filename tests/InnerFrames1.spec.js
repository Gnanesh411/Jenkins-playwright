const {test, expect} = require('@playwright/test');

test('should handle inner frames correctly', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/', { waitUntil: 'load' });

    const frame3=await page.frame({url:/\/frame_3$/})
    // frame3.locator("input[name='mytext3']").fill("hello")

    //nested frames
    const childFrames = await frame3.childFrames()
    await childFrames[0].locator("//*[@id='i6']/div[3]/div").check()


    await page.waitForTimeout(4000)
});