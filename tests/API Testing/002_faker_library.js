// Install Faker library for generating random data
// npm install @faker-js/faker

const { faker } = require('@faker-js/faker');

console.log('Random Data:', faker.person.firstName());
console.log('Random Data:', faker.person.lastName());
console.log('Random Data:', faker.internet.email());