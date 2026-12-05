import {Page,Locator} from '@playwright/test';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage
{
    private readonly emailId:Locator
    private readonly password: Locator
    private readonly loginBtn:Locator
    private readonly forgotPwdLink:Locator
    private readonly pageErrorMessage:Locator

    constructor(page:Page)
    {
        super(page);
        this.emailId = page.locator('#input-email')
        this.password = page.locator('#input-password')
        this.loginBtn = page.locator("//button[text()='Login']")
        this.forgotPwdLink = page.locator("(//a[text()='Forgotten Password'])[1]")
        this.pageErrorMessage=page.locator('.alert.alert-danger.alert-dismissible');
    }

    // Public Actions Methods :

    async goToLoginPage()
    {
        await this.page.goto("/en-gb?route=account/login");
    }

    async getLoginPageTitle():Promise<string>
    {
        return await this.page.title();
    }

    async isForgotPwdLinkAvailable():Promise<boolean>
    {
        return await this.forgotPwdLink.isVisible();
    }

    async doLogin(username:string, password:string)
    {
        await this.emailId.fill(username);
        await this.password.fill(password);

        await this.loginBtn.click();

        await this.page.waitForTimeout(2000);
    }

    async getPageErrorMessage():Promise<string>
    {
        return await this.pageErrorMessage.innerText();
    }



}