//create booking--->booking id (post)
//booking id--->Get the booking (optional) (get)

//token

//booking id + request payload(json)+token---->partial update the booking(patch)
//booking id + request payload(json)+token---->full update the booking(put)
//booking id+token---->delete the booking (delete)

import {test, expect} from '@playwright/test';
import fs from 'fs';

//uitlity function to read JSON data from file
function readJson(filePath,string){
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

const BASE_URL = "https://restful-booker.herokuapp.com";

test('Update Booking - create, get, and Partial update, Full Update and Delete a booking record', async({request}) => {

// step 1: Create a booking using POST request
const createBookingData = readJson('tests/TestData/post_request_body.json');
const createResponse = await request.post(`${BASE_URL}/booking`, {data: createBookingData});
const createBookingResponseBody = await createResponse.json();
//console.log('Response Body:', createBookingResponseBody);

//validate the response status code
expect(createResponse.status()).toBe(200);
expect(createResponse.statusText()).toBe('OK');

const bookingId=createBookingResponseBody.bookingid //extracting booking id from json response body
expect(bookingId, 'Create response should contain a booking ID').toBeTruthy();
console.log("Booking ID:",bookingId)

//Step 2(optional): Get the created booking using GET request
const getResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);

//validate the response status code
expect(getResponse.status()).toBe(200);
expect(getResponse.statusText()).toBe('OK');
//expect(getResponse.ok()).toBeTruthy()

const bookingDetailsBody = await getResponse.json()
console.log("Booking details before update:",bookingDetailsBody)

//Create a Token this is required for update(Put/Patch/Delete request)
const tokenData = readJson('tests/TestData/token_request_body.json');//username and password
const tokenResponse = await request.post(`${BASE_URL}/auth`, {
    data: tokenData,
    maxRetries: 2,
});

//validate the response status code
expect(tokenResponse.status()).toBe(200);
expect(tokenResponse.statusText()).toBe('OK');

const tokenJsonBody = await tokenResponse.json();
const token = tokenJsonBody.token
expect(token, 'Auth response should contain a token').toBeTruthy();
console.log("Token Generated:",token)

//Step 3: Partial Update the booking using PATCH request with token in headers
const partial_updateData = readJson('tests/TestData/patch_request_body.json');
const partial_updateResponse=await request.patch(`${BASE_URL}/booking/${bookingId}`,
    {
        headers:{
            "Content-Type":"application/json",
            "Cookie": `token=${token}`,
        },
        data: partial_updateData
    });
//validate the response status code
expect(partial_updateResponse.status()).toBe(200);
expect(partial_updateResponse.statusText()).toBe('OK');

const updatePatchBookingResponseBody=await partial_updateResponse.json()
console.log("Partial update booking successfully:",updatePatchBookingResponseBody)

//Step 4: Full Update the booking using PUT request with token headers
const full_updateData = readJson('tests/TestData/put_request_body.json');
const full_updateResponse=await request.put(`${BASE_URL}/booking/${bookingId}`,
    {
        headers:{
            "Content-Type":"application/json",
            "Cookie": `token=${token}`,
        },
        data: full_updateData
    });
//validate the response status code
expect(full_updateResponse.status()).toBe(200);
expect(full_updateResponse.statusText()).toBe('OK');

const updatePutBookingResponseBody=await full_updateResponse.json()
console.log("Full update booking successfully:",updatePutBookingResponseBody)

//Step 5- Delete the booking data
const deleteData=await request.delete(`${BASE_URL}/booking/${bookingId}`,
    {
        headers:{
            "Content-Type":"application/json",
            "Cookie": `token=${token}`,
        },
    });
expect(deleteData.status()).toBe(201);
expect(deleteData.statusText()).toBe('Created');    
console.log("Booking details has been deleted successfully")
})