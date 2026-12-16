/*
Prerequisites:
Install the required packages
    npm install ajv

AJV is used for JSON Schema validation
AJV stands for "Another JSON Schema Validator".

ajv.compile(schema) returns a validator function,
validate(data) checks if the response macthes the schema
*/
import {test, expect} from '@playwright/test';
import Ajv from 'ajv';

test('JSON Schema Validation for API', async ({request}) => {

    //step 1: send request and get the response
    const response = await request.get('https://mocktarget.apigee.net/json');
    const responseBody= await response.json()
    console.log("Response Body: ", responseBody);

    //step 2: define the expected JSON schema
    const schema = {
        "type": "object",
        "properties": {
            "firstName": { "type": "string" },
            "lastName": { "type": "string" },
            "city": { "type": "string" },
            "state": { "type": "string"}
        },
        "required": ["firstName", "lastName", "city", "state"],
        "additionalProperties": false
    };

    //step 3: create an instance of Ajv and check the response against the schema
    const ajv = new Ajv();
    const validate = ajv.compile(schema);// returns a validator function
    const isvalid = validate(responseBody);// checks if the response matches the schema

    expect(isvalid).toBe(true);// assert that the response matches the schema
})

test.only('JSON Schema Validation for API with invalid schema', async ({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    const responseBody = await response.json();
    console.log("Response Body: ", responseBody);

    const schema = {
        "type": "object",
        "properties": {
            "userId": { "type": "number" },
            "id": { "type": "number" },
            "title": { "type": "string" },
            "body": { "type": "string" }
        },
        "required": ["userId", "id", "title", "body"],
        "additionalProperties": false
    };

    const ajv = new Ajv();//initialize ajv instance
    const validate = ajv.compile(schema);// returns a validator function
    const isvalid = validate(responseBody);// checks if the response matches the schema

    expect(isvalid).toBe(true);
})