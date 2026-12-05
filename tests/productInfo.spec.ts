import {test,expect} from '../src/fixtures/pageFixtures.js';

test.beforeEach(async ({loginPage})=>
{
     await loginPage.goToLoginPage();
     await loginPage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);

})

test("Verify Product Images Count", async({homePage, searchResultsPage, productInfoPage})=>
{
    await homePage.doSearch("Macbook");
    await searchResultsPage.selectAndClickProduct("MacBook Air");

    let imagesCount=await productInfoPage.getProductImagesCount();

    expect(imagesCount).toBeGreaterThan(0);

})

test("Verify Product Complete Information Details", async({homePage, searchResultsPage, productInfoPage})=>
{
    await homePage.doSearch("Macbook");
    await searchResultsPage.selectAndClickProduct("MacBook Air");

    let productInfo=await productInfoPage.getProductCompleteInfo();

    console.log(productInfo);

    expect.soft(productInfo.get("Brand")).toBe("Apple");
    expect.soft(productInfo.get("Product Code")).toBe("Product 17");
    expect.soft(productInfo.get("Reward Points")).toBe("700");
    expect.soft(productInfo.get("Availability")).toBe("In Stock");
    expect.soft(productInfo.get("Product Price")).toBe("$1,202.00");

})

test("Check if Logo is available on Product Info Page", async({productInfoPage})=>
{
    let isLogoVisible=await productInfoPage.isLogoVisible();
    expect(isLogoVisible).toBeTruthy();

})

test("Check total footer count on Product Info Page", async({productInfoPage})=>
{
    let footerCount=await productInfoPage.getPageFootersCount();
    expect(footerCount).toBe(15);

})
