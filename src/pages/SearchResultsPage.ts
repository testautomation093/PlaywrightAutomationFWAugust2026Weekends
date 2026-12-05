import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class SearchResultsPage extends BasePage 
{
    private readonly resultHeader: Locator   // This is the locator for the search results page header name
    private readonly searchResults: Locator

    constructor(page: Page) {
        super(page);
        this.resultHeader = page.locator("h1");
        this.searchResults = page.locator("div.product-thumb");

    }

    async getSearchResultsPageHeader(): Promise<string>
    {
        return await this.resultHeader.innerText();
    }

    async getSearchResultsCount():Promise<number>
    {
        return await this.searchResults.count();
    }

    async selectAndClickProduct(productName:string):Promise<void>
    {
        let productLocator:Locator=this.page.getByRole('link', {name:productName, exact:true}).first();
    
        console.log(`Clicking on the product : ${productName}`);

        await productLocator.click();
    
    }




}