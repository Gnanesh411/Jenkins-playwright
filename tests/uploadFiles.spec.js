//Reference : https://playwright.dev/docs/input#upload-files
import {test,expect} from '@playwright/test'

test("Upload Single File",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.waitForSelector('#singleFileInput')

    // await page.locator('#singleFileInput').click()
    await page.locator('#singleFileInput').setInputFiles('tests/uploadFiles/Assertions.txt')
    await page.locator('//button[text()="Upload Single File"]').click()

    await page.waitForTimeout(10000)
})

test.only("Upload Multiple Files",async({page})=>{
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
    await page.locator('#filesToUpload').setInputFiles(['tests/uploadFiles/Assertions.txt','tests/uploadFiles/Signature.jpg'])
    await page.waitForTimeout(3000)

    await expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('Assertions.txt')
    await expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('Signature.jpg')
    await page.waitForTimeout(3000)

    //Removing Files
    await page.locator('#filesToUpload').setInputFiles([])
    await page.waitForTimeout(3000)

    await expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected')
    await page.waitForTimeout(3000)
    

})