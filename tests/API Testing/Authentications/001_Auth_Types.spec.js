import {test, expect} from '@playwright/test'
import{buffer} from 'buffer'//import buffer package to encode the username and password for Basic Authentication
import dotenv from 'dotenv'//import dotenv package to read the .env file
dotenv.config()//load the environment variables from the .env file

test.describe('Authentication Types', () => {
    test('1. No Authentication', async ({ request }) => {
        const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")

        //Step 2: Validate the response status code and response body
        expect(response.status()).toBe(200)

        const responseBody = await response.json()
        console.log(responseBody)

        expect(responseBody.userId).toBe(1)
        expect(responseBody.id).toBe(1)
        expect(responseBody).toHaveProperty('title')
        expect(responseBody).toHaveProperty('body')
    })

    //Step 1: Create a test for Basic Authentication
    //https://postman-echo.com/basic-auth
    //username: postman, 
    //password: password
    test('2. Basic Authentication', async ({ request }) => {
        const username = process.env.BASIC_AUTH_USERNAME
        const password = process.env.BASIC_AUTH_PASSWORD

        // this will convert data to encoded string format
        const base64Credentials = Buffer.from(`${username}:${password}`).toString('base64')//cG9zdG1hbjpwYXNzd29yZA==
        console.log("Encoded Credentials", base64Credentials)

        const response = await request.get("https://postman-echo.com/basic-auth", {
            headers: {
                // Manually setting Basic Auth header (alternative method) - in postman
                'Authorization': `Basic ${base64Credentials}`
            }
        })
        // Validate the response
        console.log(response.status())
        expect(response.status()).toBe(200)
        const responseBody = await response.json()
        console.log(responseBody)
        expect(responseBody).toHaveProperty('authenticated', true)

    })

    //Note: For API Key Authentication, you can use the OpenWeather API as an example. You will need to sign up for an API key at https://openweathermap.org/api and replace 'YOUR_API_KEY' with your actual API key in the test below.
    test('3. API Key Authentication(Openweather API)', async ({ request }) => {

        const apiKey = process.env.OPENWEATHER_API_KEY
        const city = 'London'
        const response = await request.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)

        // Validate the response
        expect(response.status()).toBe(200)
        const responseBody = await response.json()
        console.log(responseBody)

        expect(responseBody).toHaveProperty('name', city)
        expect(responseBody.weather[0].main).toBe('Clouds')
        expect(responseBody.weather[0].description).toBe('overcast clouds')

    })
    //Git hub api url:https://api.github.com/user/repos
    test.only('4. Bearer Toke Authentication - Get User Repositories',async({request})=>{
        const token = process.env.GITHUB_TOKEN
        const response = await request.get('https://api.github.com/user/repos',{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })
        expect(response.status()).toBe(200)
        const responseBody=await response.json()
        console.log(responseBody)
        for(const repoNames of responseBody){
            console.log(repoNames.name)
        }
        console.log(`count:${responseBody.length}`)
    })
})