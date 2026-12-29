import {test as base} from '@playwright/test'

export const test=base.extend({    
    fixtureA: async({},use)=>{
        const a = "I am a fixtureA"
        console.log('Before test fixture A');
        await use(a);
        console.log('After test fixture A')
    },
    fixtureB: async({},use)=>{
        const b = "I am a fixtureB"
        console.log('Before test fixture B')
        await use(b)   
        console.log('After test fixture B')
        
    }
})