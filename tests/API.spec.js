const{test, expect} = require('@playwright/test');
const userId=1;
const invalidUsers = [];

test('Get Users', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    const ids = body.map(user => user.id);
    expect(new Set(ids).size).toBe(ids.length);
    body.forEach(user => {
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email');
        expect(typeof user.id).toBe('number');
        expect(typeof user.name).toBe('string');
        expect(user.address).toHaveProperty('geo');
        expect(user.address.geo).toHaveProperty('lat');
        expect(user.address.geo).toHaveProperty('lng');
        const phone = user.phone;
        //allowing x for extension, block any other letters
        const hasInvalidLetters = /[a-wy-zA-WY-Z]/.test(phone);
        if (hasInvalidLetters) {
            invalidUsers.push(user);
            console.log(" Invalid Phone Found (Invalid Letters Detected):");
            console.log(JSON.stringify(user, null, 2));
        }
     /*const hasLetters = /[a-zA-Z]/.test(phone);

        if (hasLetters) {
            invalidUsers.push(user);

            console.log(" Invalid Phone Found (Letters Not Allowed):");
            console.log(JSON.stringify(user, null, 2));
        }*/
    });
    
       console.log(await response.json());
});

// Create user
test('Create User', async ({request}) =>{
const response = await request.post('https://jsonplaceholder.typicode.com/users', {
        data:{
            name: 'John Doe',
            email: 'john.doe@example.com',
            address: {
                street: '123 Main St',
                suite: 'Apt. 5',
                city: 'New York',
                zipcode: '10001',
                geo: {
                    lat: '40.7128',
                    lng: '-74.0060'
                }
            },
            phone: '1-555-555-5555',
            website: 'example.org',
            company: {
                name: 'Example Corp',
                catchPhrase: 'Innovative solutions for modern businesses',
                bs: 'synergize scalable supply-chains'
            }
        },
        headers:{
            'Accept': 'application/json'
        }
 });
    console.log(await response.json());
    expect(response.status()).toBe(201);
    const body = await response.json();
    console.log(JSON.stringify(body, null,2));
    const expectedKeys = [
        'id',
         'name', 
         'email',
          'address',
           'phone',
            'website',
             'company'
            ];
    const actualKeys = Object.keys(body);

    expectedKeys.forEach(key => {
        expect(actualKeys).toContain(key); 
    });

 });

// Update user 
test('Update User', async ({request}) =>{
    console.log(userId);
const getResponse = await request.get('https://jsonplaceholder.typicode.com/users/' )
        const users = await getResponse.json();

    // Find user by ID
    const user = users.find(u => u.id === userId);

    if (!user) {
        console.log(` User with ID ${userId} not found`);
        return;
    }

    console.log("User found, updating:", userId);
 const response = await request.put('https://jsonplaceholder.typicode.com/users/' + userId,
     {

        data: 
        { name: "John doe", email: "john.doe.updated@example.com", company: { name: "Updated Company" } , phone: '1-555-555-5555' },
 });
    console.log(await response.json());
    expect(response.status()).toBe(200);
});


// Delete user

test ('Delete User', async ({request}) =>{
const getRes = await request.get('https://jsonplaceholder.typicode.com/users/' + userId);
    const user = await getRes.json();
    const response = await request.delete('https://jsonplaceholder.typicode.com/users/' + userId);
    if (user && user.id==userId) {
        console.log("User existed->delete called");
        expect([200, 204]).toContain(response.status());
    } else {
        console.log("User not found");
        expect([200, 204]).toContain(response.status());

    }

});

