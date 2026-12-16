import {test, expect} from '@playwright/test';


const BASE_URL = 'https://restful-booker.herokuapp.com';
test.skip('Get Booking Details by  ID - path parameter', async ({request}) => {
    
    const bookingId = 1; // Replace with the actual booking ID you want to retrieve

    // Send GET request to retrieve booking details by ID
    const response = await request.get(`${BASE_URL}/booking/${bookingId}`);//https://restful-booker.herokuapp.com/booking/1
    const responseBody = await response.json();
    console.log('Response Body:', responseBody);

    //validate the response status code
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');

    //optional: Validate the response body structure and content
    expect(responseBody).toHaveProperty('firstname');
    expect(responseBody).toHaveProperty('lastname');
    expect(responseBody).toHaveProperty('totalprice');
    expect(responseBody).toHaveProperty('depositpaid');
    expect(responseBody).toHaveProperty('bookingdates');
    expect(responseBody.bookingdates).toHaveProperty('checkin');
    expect(responseBody.bookingdates).toHaveProperty('checkout');
    expect(responseBody).toHaveProperty('additionalneeds');
})

test('Get Booking Details by  ID - query parameter', async ({request}) => {
    
    const firstName = 'Jim'; // Replace with the actual first name you want to filter by
    const lastName = 'Brown'; // Replace with the actual last name you want to filter by

    // Send GET request to retrieve booking details by ID
    const response = await request.get(`${BASE_URL}/booking?firstname=${firstName}&lastname=${lastName}`);
    const responseBody = await response.json();
    console.log('Response Body:', responseBody);

    /*
    Response Body: [
  { bookingid: 8 },
  { bookingid: 36 },
  { bookingid: 125 },
  { bookingid: 226 },
  { bookingid: 338 },
  { bookingid: 444 }
]
*/

    //validate the response status code
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');

    //optional: Validate the response body structure and content
    // expect(responseBody).toHaveProperty('firstname');
    // expect(responseBody).toHaveProperty('lastname');

    //Verify booking id should be number and greater than 0
    for(const item of responseBody){
        expect(item).toHaveProperty('bookingid');
        expect(item.bookingid).toEqual(expect.any(Number));
        expect(item.bookingid).toBeGreaterThan(0);
    }
})