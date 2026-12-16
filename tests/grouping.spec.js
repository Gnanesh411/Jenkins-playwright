import {test,except} from '@playwright/test'


test.beforeAll(async()=>{
    console.log('this is beforeall hook...')
})
test.afterAll(async()=>{
    console.log('this is afterall hook...')
})
test.beforeEach(async()=>{
    console.log('this is beforeEach hook...')
})
test.afterEach(async()=>{
    console.log('this is afterEach hook...')
})


test.describe.skip('Group1',async () =>{

test('Test1',async ({page})=>{
    console.log('this is test1...')
})

test('Test2',async ({page})=>{
    console.log('this is test2...')
})

})

test.describe('Group2',async()=>{

test('Test3',async ({page})=>{
    console.log('this is test3...')
})

test('Test4',async ({page})=>{
    console.log('this is test4...')
})

})




