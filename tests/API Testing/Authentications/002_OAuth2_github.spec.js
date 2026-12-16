/*
API End Points: https://docs.github.com/en/rest/repos?apiVersion=2026-03-10

=========================================================
GitHub OAuth2 Authentication + API Chaining
=========================================================

Pre-requisites:
---------------

Step 1: Manually create an OAuth App in GitHub

Step 2:Manually get the Client ID and Client Secret from the OAuth App
Store them in the .env file.

Step 3:Generate the Autherization Code manually by opening the autherization URL in the browser.
Store the Autherization Code in the .env file.

Step 4: Exchange the Autherization Code for an Access Token
(This is done automatically in the first test.)

Step 5: Reuse the same Access Token in all remaining tests.

=============================================================
Flow

Generate Access Token

Create Repository

Get Repository

Update Repository

Verify Update

Delete Repository

Verify Deletion

*/

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv'; // import dotenv package to read the .env file
import { request } from 'node:http';
dotenv.config() // load the environment variables from the .env file

const GITHUB_CONFIG = 
{
    clientId: 
    process.env.GITHUB_CLIENT_ID,
    clientSecret: 
    process.env.GITHUB_CLIENT_SECRET,
    authorizationCode: 
    process.env.GITHUB_AUTHORIZATION_CODE,
    tokenUrl: 
    process.env.GITHUB_TOKEN_URL,
    apiBaseUrl: 
    process.env.GITHUB_API_BASE_URL,
    owner: 
    process.env.GITHUB_USERNAME,
};

let accessToken =''
let repoName = ''
const updateDescription = 'Repository updated using Playwright API'

test.describe.serial('GitHub OAuth2 API chaining', () => {

    //Test 1:Generate Token
    test('Generate OAuth2 Access Token', async ({ request }) => {
        const response = await request.post(GITHUB_CONFIG.tokenUrl, {
            headers: {
                Accept: 'application/json',
            },
            form: {
                client_id: GITHUB_CONFIG.clientId,
                client_secret: GITHUB_CONFIG.clientSecret,
                code: GITHUB_CONFIG.authorizationCode,
            },
        });
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy();

        const body = await response.json();
        accessToken = body.access_token
        console.log('Token:',accessToken)
        expect(body.access_token).toBeTruthy();
        console.log('access token generated successfully')
    });

    test('Create Repository',async({request})=>{
        repoName = `playwright-repo-${Date.now()}`;
        const response = await request.post(
        `${GITHUB_CONFIG.apiBaseUrl}/user/repos`,
        {
        headers:{
            Authorization:`Bearer ${process.env.GITHUB_TOKEN}`,
            Accept:'application/vnd.github+json'
            },
        data:{
                name:repoName,
                description:'Repository created using Playwright',
                private:false
            }
        })
        expect(response.status()).toBe(201)
        const body = await response.json()
        expect(body.name).toBe(repoName)
        console.log('Repository Created Successfully')
    })

    test('Get Repository',async({request})=>{
        const response = await request.get(
        `${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`,
        {
        headers:{
            Authorization:`Bearer ${accessToken}`,
            Accept:'application/vnd.github+json'
            },
        })
        expect(response.status()).toBe(200)
        const body = await response.json()
        expect(body.name).toBe(repoName)
        expect(body.owner.login).toBe(GITHUB_CONFIG.owner)
        console.log('Repository retrived Successfully')
    })

    test('Update Repository',async({request})=>{
        const response = await request.patch(
        `${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`,
        {
        headers:{
            Authorization:`Bearer ${accessToken}`,
            Accept:'application/vnd.github+json'
            },
        data:{
                description:updateDescription,
                homePage:'https://playwright.dev',
                has_issues:true
            }
        })
        expect(response.status()).toBe(200)
        const body = await response.json()
        expect(body.description).toBe(updateDescription)
        console.log('Repository Updated Successfully')
    })
    
    test('Delete Repository',async({request})=>{
        const response = await request.delete(
        `${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`,
        {
        headers:{
            Authorization:`Bearer ${accessToken}`,
            Accept:'application/vnd.github+json'
            },
        })
        console.log('Delete Repository Response Status',response.status())
        expect(response.status()).toBe(204)
        console.log('Repository Deleted Successfully')
    })

    test('Verify Delete Repository',async({request})=>{
        const response = await request.get(
        `${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`,
        {
        headers:{
            Authorization:`Bearer ${accessToken}`,
            Accept:'application/vnd.github+json'
            },
        })
        console.log('Verify Repository Deletion Response Status',response.status())
        expect(response.status()).toBe(404)
        console.log('Repository Deleted Verified Successfully')
    })

});