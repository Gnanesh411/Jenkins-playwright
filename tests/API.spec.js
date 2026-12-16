const {test, expect} = require('@playwright/test');

var userId;
test('Get all users', async ({request}) => {
  
    const response = await request.get('https://reqres.in/api/users?page=2')
    console.log(await response.json()); // Log the response body to the console
    expect(response.status()).toBe(200);
})

test('Create a new user', async ({request}) => {
  
    const response = await request.post('https://reqres.in/api/users', {
        data: {
            name: 'John Doe',
            job: 'Software Engineer'
        },
        headers: {
            'Accept': 'application/json'
        }
    });
    console.log(await response.json()); // Log the response body to the console
    expect(response.status()).toBe(201);

    var res = await response.json();
    userId = res.id;
})

test('Update the user', async ({request}) => {
    const response = await request.put(`https://reqres.in/api/users/${userId}`, {
        data:{
            name: 'John Doe Updated',
            job: 'Senior Software Engineer'
        },
        headers: {
            'Accept': 'application/json'
        }
    });
    console.log(await response.json()); // Log the response body to the console
    expect(response.status()).toBe(200);
})

test('Delete the user', async ({request}) => {
    const response = await request.delete(`https://reqres.in/api/users/${userId}`);
    expect(response.status()).toBe(204);
})