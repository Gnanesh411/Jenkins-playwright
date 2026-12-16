/*
Test: Create Booking API Test
Request Type: POST
Request Body: Static

*/

import {test, expect} from '@playwright/test';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Create Booking API Test',async ({request})=>{

    //static payload for creating a booking
    const requestPayload = {
        "firstname": "John",
        "lastname": "Doe",
        "totalprice": 1000,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2026-11-21",
            "checkout": "2026-01-24"
        },
        "additionalneeds": "Breakfast"
    };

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
    expect(bookingDetails).toMatchObject(requestPayload);

    //Validate the booking dates in the response body
    expect(bookingDetails.bookingdates).toMatchObject(requestPayload.bookingdates);


})