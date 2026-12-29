import { test as base, expect } from "@playwright/test"

export const test = base.extend({
    qaUrl: async ({}, use) => {
        const qaUrl1 = "bing.com";
        console.log('Before Fixture')
        await use(qaUrl1);
        console.log('After Fixture')
    },
});

test('custom fixtures',async({qaUrl})=>{
    expect(qaUrl).toBe('bing.com')
    console.log('url is:',qaUrl)
})