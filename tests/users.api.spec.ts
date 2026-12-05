import {test,expect} from "@playwright/test";

let AUTH_TOKEN={'Authorization':'Bearer cec5b9d5f18030b14a3d81318b360ed2ee4573d227688ee4d48bdbb4c4d4b6e0'}

test("Fetch All User Data from GoRest",async({request})=>
{
    let response=await request.get("https://gorest.co.in/public/v2/users",{headers:AUTH_TOKEN});

    console.log(response);

    console.log("*************************");

    let responseBody=await response.json();
    console.log(responseBody);

    console.log("Status Code is : "+response.status());

    console.log("Status Message is : "+response.statusText());
})

test("Fetch Single User Data from GoRest",async({request})=>
{
    let response=await request.get("https://gorest.co.in/public/v2/users/8723777",{headers:AUTH_TOKEN});

    console.log("*************************");

    let responseBody=await response.json();
    console.log(responseBody);

    console.log("Status Code is : "+response.status());

    console.log("Status Message is : "+response.statusText());
})

test("Create a new User from GoRest",async({request})=>
{

    let userData= {
    "name": "Nishant Automation",
    "email": `nltech${Date.now()}@gmail.com`,
    "gender": "male",
    "status": "active"
      }

    let response=await request.post("https://gorest.co.in/public/v2/users"
                                      ,{headers:AUTH_TOKEN, data:userData});

    console.log("*************************");

    let responseBody=await response.json();
    console.log(responseBody);

    console.log("Status Code is : "+response.status());

    console.log("Status Message is : "+response.statusText());

})


test("Update already created User from GoRest",async({request})=>
{

    let userData= {
    "name": "Nishant Goel",
    "email": `nltech${Date.now()}@gmail.com`,
    "gender": "male",
    "status": "inactive"
      }

    let response=await request.put("https://gorest.co.in/public/v2/users/8723777"
                                      ,{headers:AUTH_TOKEN, data:userData});

    console.log("*************************");

    let responseBody=await response.json();
    console.log(responseBody);

    console.log("Status Code is : "+response.status());

    console.log("Status Message is : "+response.statusText());

})


test("Delete Created User Data from GoRest",async({request})=>
{
    let response=await request.delete("https://gorest.co.in/public/v2/users/8723777",{headers:AUTH_TOKEN});

    console.log("*************************");

    console.log("Status Code is : "+response.status());

    console.log("Status Message is : "+response.statusText());
})