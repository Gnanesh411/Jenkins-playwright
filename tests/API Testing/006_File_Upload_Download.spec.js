/*
File Upload & Download using API Chaining
API Reference:
https://api.qaautomationlabs.com/v1/files/upload
*/
import { test, expect } from '@playwright/test';
import fs from 'fs';
test.describe.serial('File Upload & Download using API Chaining', async () => {
    let uploadTextFile = '';
    // Step 1: Upload the file
    test('File Upload', async ({ request }) => {
        const response = await request.post('https://api.qaautomationlabs.com/v1/files/upload', {
            multipart: {
                file:{
                    name:'Assertions.txt',
                    mimeType:'text/plain',
                    buffer: fs.readFileSync('tests/uploadFiles/Assertions.txt')
                }
            }
        });
        expect(response.status()).toBe(201);
        const uploadResponse = await response.json();
        expect(uploadResponse.data).toHaveProperty('filename', 'Assertions.txt');
        uploadTextFile = uploadResponse.data.filename;
        console.log('File uploaded successfully:', uploadTextFile);
    })
    test('File Download', async ({ request }) => {
        // Step 2: Download the file using the uploaded filename
        const downloadResponse = await request.get(`https://api.qaautomationlabs.com/v1/files/download/${uploadTextFile}`);
        expect(downloadResponse.status()).toBe(200);
        const downloadedContent = await downloadResponse.text();
        console.log('Downloaded file content:', downloadedContent);
        expect(downloadedContent).toContain('Aarav Sharma');
    })
})