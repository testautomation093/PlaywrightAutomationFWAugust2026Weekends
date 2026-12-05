import {test,expect} from '../../src/fixtures/apiFixtures.js';

const TOKEN= process.env.API_TOKEN;

let AUTH_TOKEN= {'Authorization' : `Bearer ${TOKEN}`};
let userId:number;

test.describe.serial("End to End API Testing - GOREST API", ()=>
{
test("Get All Users API Test - GoREST API", async({apiHelper})=>
{

    let response=await apiHelper.getRequest("/public/v2/users/", AUTH_TOKEN);

    console.log(response.responseBody);

    expect(response.statusCode).toBe(200);

    expect(response.responseBody.length).toBeGreaterThan(0);
})


test("Create new Users API Test - GoREST API", async({apiHelper})=>
{
    let userData= {
    "name": "Nishant Goel",
    "email": `nltech${Date.now()}@gmail.com`,
    "gender": "male",
    "status": "active"
      }

    let response=await apiHelper.postRequest("/public/v2/users/",userData, AUTH_TOKEN);

    console.log(response.responseBody);

    expect(response.statusCode).toBe(201);

    expect.soft(response.responseBody.name).toBe(userData.name);
    expect.soft(response.responseBody.gender).toBe(userData.gender);
    expect.soft(response.responseBody.status).toBe(userData.status);

    userId=response.responseBody.id;
    console.log("The User id is : "+userId);

})

test("Update the data for already created user API Test - GoREST API", async({apiHelper})=>
{
    let userData= {
    "name": "Nishant Automation Trainings",
    "email": `nltech${Date.now()}@gmail.com`,
    "gender": "male",
    "status": "inactive"
      }

    let response=await apiHelper.updateRequest(`/public/v2/users/${userId}`,userData, AUTH_TOKEN);

    console.log(response.responseBody);

    expect(response.statusCode).toBe(200);

    expect.soft(response.responseBody.name).toBe(userData.name);
    expect.soft(response.responseBody.gender).toBe(userData.gender);
    expect.soft(response.responseBody.status).toBe(userData.status);

})

test("Delete Already Created User API Test - GoREST API", async({apiHelper})=>
{

    let response=await apiHelper.deleteRequest(`/public/v2/users/${userId}`, AUTH_TOKEN);

    expect(response.statusCode).toBe(204);
    expect(response.statusText).toBe("No Content");
})

test("Fetch already deleted User API Test - GoREST API", async({apiHelper})=>
{

    let response=await apiHelper.getRequest(`/public/v2/users/${userId}`, AUTH_TOKEN);

    console.log(response.responseBody);
    expect(response.statusCode).toBe(404);
})
})

