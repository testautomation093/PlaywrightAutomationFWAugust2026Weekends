import {test,expect} from '../src/fixtures/pageFixtures.js';

test.beforeEach(async ({loginPage})=>
{
     await loginPage.goToLoginPage();
     await loginPage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);

})

test("Home Page Title Test @sanity", async ({homePage})=>
{
    let homePageTitle=await homePage.getHomePageTitle();
    expect(homePageTitle).toBe("My Account");
})

test("Home Page Logout Link Test", async ({homePage})=>
{
    let isLogoutLinkAvailable=await homePage.isLogOutLinkAvailable();
    expect(isLogoutLinkAvailable).toBeTruthy();
})

test("Home Page Headers Test @sanity", async ({homePage})=>
{
   let headers=await homePage.getHomePageHeaders();

   expect.soft(headers).toHaveLength(3);
   expect.soft(headers).toEqual(["My Orders", "My Affiliate Account", "Newsletter"]);

})