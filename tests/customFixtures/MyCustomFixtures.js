import {test as base} from '@playwright/test'

export const test = base.extend({
    fixtureA: async({},use)=>{
        const a = "I am TesterA"
        console.log("Before part of textfixture A")
        await use(a)
        console.log('After part of text fixture A')
    }
});