import {test,expect} from '@playwright/test'

test('Tag test1@smoke', async({page})=>{
    console.log("Tag test1 started")
})

test('Tag test2@regression', async({page})=>{
    console.log("Tag test2 started")
})

test('Tag test3@smoke@sanity', async({page})=>{
    console.log("Tag test3 started")
})

test('Tag test4@regression', async({page})=>{
    console.log("Tag test4 started")
})

test('Tag test5@sanity', async({page})=>{
    console.log("Tag test5 started")
})