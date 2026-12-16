import {test,expect} from '@playwright/test'

//only
// test.only('test1', async({page})=>{
//     console.log("This is test1")
// })

//skip
/*test.skip('test2', async({page})=>{
    console.log("This is test2")
})*/
/*
test('test3', async({page,browserName})=>{
    console.log("This is test3")
    if(browserName==='chromium'){
        test.skip()
    }
})
*/
//FIXME
/*test('test4', async({page})=>{
    test.fixme()
    console.log("This is test4")
})*/

//fail
/*test('test5', async({page})=>{
    test.fail()
    console.log("This is test5")
    expect(1).toBe(2) // If both expected and actual values are failed, then test will pass
})*/

/*test('test6', async({page,browserName})=>{
    console.log("This is test6")
    if(browserName==='firefox'){
        test.fail()
    }
})*/

//slow
test('test7', async({page,browserName})=>{
    //test.slow() //triple the timeout for this test
    test.setTimeout(3000)
    await page.goto("https://www.google.com")
    console.log("This is test7")
})

