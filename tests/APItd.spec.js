const { test, expect } = require('@playwright/test');
const usersData = require('../testdata/users.json');


usersData.forEach((user) => {

  test(`Create User - ${user.name}`, async ({ request }) => {

    const response = await request.post(
      'https://jsonplaceholder.typicode.com/users',
      {
        data: {
          name: user.name,
          email: user.email,
          phone: '1-555-555-5555'
        },
        headers: {
          'Accept': 'application/json'
        }
      }
    );

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe(user.name);
    expect(body.email).toBe(user.email);

  });
  

});