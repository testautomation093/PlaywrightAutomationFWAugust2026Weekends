import {test,expect} from '../src/fixtures/pageFixtures.js';

test.beforeEach(async ({loginPage})=>
{
     await loginPage.goToLoginPage();
     await loginPage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);

})

test("Verify Search Functionality Header Test", async ({homePage, searchResultsPage})=>
{
    await homePage.doSearch("macbook");
    let searchHeader=await searchResultsPage.getSearchResultsPageHeader();

    expect(searchHeader).toContain("Search - macbook");

})

test("Verify Search Functionality Result Count", async({homePage,searchResultsPage})=>
{

    await homePage.doSearch("macbook");
    let searchCount=await searchResultsPage.getSearchResultsCount();

    expect(searchCount).toBeGreaterThan(0);

})

test("Verify click Product landing us to Product Info Page", async({homePage,searchResultsPage,page})=>
{

    await homePage.doSearch("macbook");
    await searchResultsPage.selectAndClickProduct("MacBook Air")

   expect(page).toHaveTitle("MacBook Air");

})