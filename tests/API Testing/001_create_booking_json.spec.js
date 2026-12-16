/*
Test: Create Booking API Test
Request Type: POST
Request Body: from JSON file

*/

import {test, expect} from '@playwright/test';
import fs from 'fs';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Create Booking API Test using JSON Data',async ({request})=>{

    //Reading data from json
    const jsonPath = "tests/TestData/post_request_body.json";
    const requestPayload = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    //send POST request to create a booking
    const response = await request.post(`${BASE_URL}/booking`, {data: requestPayload});
    const responseBody = await response.json();
    console.log('Response Body:', responseBody);

    //assert the response status code
    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe('OK')

    //Validate the response body
    expect(responseBody).toHaveProperty('bookingid');
    expect(responseBody).toHaveProperty('booking');
    expect(responseBody.bookingid).toEqual(expect.any(Number));

    //Validate the booking details in the response body
    const bookingDetails = await responseBody.booking;
    expect(bookingDetails).toMatchObject({
        firstname: requestPayload.firstname,
        lastname: requestPayload.lastname,
        totalprice: requestPayload.totalprice,
        depositpaid: requestPayload.depositpaid,
        additionalneeds: requestPayload.additionalneeds
    });

    //Validate the booking dates in the response body
    expect(bookingDetails.bookingdates).toMatchObject({
        checkin: requestPayload.bookingdates.checkin,
        checkout: requestPayload.bookingdates.checkout
    });

})