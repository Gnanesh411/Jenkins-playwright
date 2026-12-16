/*
Test: Create Booking API Test
Request Type: POST
Request Body: from JSON file

Install Luxon is a library for working with dates and times in JavaScript.
    npm install luxon

*/

import {test, expect} from '@playwright/test';
import fs from 'fs';
import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Create Booking API Test using Faker Data',async ({request})=>{

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({min: 100, max: 1000});
    const depositPaid = faker.datatype.boolean();
    const checkinDate = DateTime.now().toFormat('yyyy-MM-dd'); // Current date in ISO format
    const checkoutDate = DateTime.now().plus({ days: 7 }).toFormat('yyyy-MM-dd'); // 7 days from now in ISO format
    const additionalNeeds = "Breakfast"

    const requestPayload = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: depositPaid,
        bookingdates: {
            checkin: checkinDate,
            checkout: checkoutDate
        },
        additionalneeds: additionalNeeds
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