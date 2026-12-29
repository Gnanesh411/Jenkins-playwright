//import {test} from '../tests/customFixtures/MyCustomFixtures'
import {test} from '../tests/customFixtures/MyCustomFixturesTwo'

// test('Fixure',async({fixtureA})=>{
//   console.log(fixtureA)
// })

test('Multiple Fixtures',async({fixtureA,fixtureB})=>{

  console.log(fixtureA)
  console.log(fixtureB)

})

