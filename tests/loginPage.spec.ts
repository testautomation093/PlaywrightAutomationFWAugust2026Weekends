import {test,expect} from '../src/fixtures/pageFixtures.js';
import {CsvHelper} from '../src/utils/csvUtils.js';
import {ExcelHelper} from '../src/utils/excelUtils.js';
import {JsonHelper} from '../src/utils/jsonUtils.js';

test.beforeEach(async ({loginPage})=>
{
    await loginPage.goToLoginPage();

})

test("Login Page Test", async ({loginPage})=>
{
    let title=await loginPage.getLoginPageTitle();
    expect(title).toBe("Account Login");
})

test("Forgot Password Link Exist Test", async ({loginPage})=>
{
    let isForgotPwdAvailable=loginPage.isForgotPwdLinkAvailable();
    expect(isForgotPwdAvailable).toBeTruthy();
  
})

test("User Doing Actual Login Test @sanity", async ({loginPage,homePage})=>
{
    await loginPage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);

    // assertion will do :

    let flag:boolean=await homePage.isLogOutLinkAvailable();

    expect(flag).toBeTruthy();
})

// Negative Testing :

let testData=CsvHelper.readCsv("src/testData/loginData.csv");

for(let data of testData)
{
    test(`Negative Login from CSV with username : ${data.username} and password : ${data.password}`,async({loginPage})=>
    {
        await loginPage.doLogin(data.username,data.password);

        let errorMessage=await loginPage.getPageErrorMessage();

        expect(errorMessage).toBe(" Warning: No match for E-Mail Address and/or Password.");

    })
    
}

// Negative Testing with Excel file :

let testData2=ExcelHelper.readExcel("src/testData/LoginData.xlsx");

for(let data of testData2)
{
    test(`Negative Login from EXCEL with username : ${data.username} and password : ${data.password}`,async({loginPage})=>
    {
        await loginPage.doLogin(data.username,data.password);

        let errorMessage=await loginPage.getPageErrorMessage();

        expect(errorMessage).toBe(" Warning: No match for E-Mail Address and/or Password.");

    })
    
}

// Negative Testing with JSON file :

let testData3=JsonHelper.readJson("src/testData/jsonData.json");

for(let data of testData3)
{
    test(`Negative Login from JSON file with username : ${data.username} and password : ${data.password}`,async({loginPage})=>
    {
        await loginPage.doLogin(data.username,data.password);

        let errorMessage=await loginPage.getPageErrorMessage();

        expect(errorMessage).toBe(" Warning: No match for E-Mail Address and/or Password.");

    })
    
}