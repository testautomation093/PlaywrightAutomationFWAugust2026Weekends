import {Page,Locator} from '@playwright/test';
import { BasePage } from './BasePage.js';

export class HomePage extends BasePage
{
    private readonly headers:Locator
    private readonly logoutLink: Locator

    constructor(page:Page)
    {
        super(page);
        this.headers = page.locator("h2");
        this.logoutLink = page.locator("(//a[text()='Logout'])[2]");
    }

    async getHomePageTitle(): Promise<string>
    {
        return await this.page.title();
    }

    async getHomePageHeaders(): Promise<string[]>
    {
        let headersList:string[]=await this.headers.allInnerTexts();
        return headersList;
    }

    async isLogOutLinkAvailable():Promise<boolean>
    {
        return await this.logoutLink.isVisible();
    }

    async doSearch(searchText:string)
    {
        console.log(`Searching for the product : ${searchText}`);

        await this.searchBar.fill(searchText);
        await this.searchIcon.click();
    }

}