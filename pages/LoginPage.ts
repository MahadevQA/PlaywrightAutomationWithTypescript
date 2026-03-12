import {Page, Locator} from '@playwright/test' 


export class LoginPage
{
    //define the varaibles -- private and readonly
    private readonly page: Page
    private readonly loginLink: Locator
    private readonly userNameInput: Locator
    private readonly passwordInput: Locator
    private readonly loginButton: Locator

    // constructor
    constructor(page:Page){

        this.page = page
        this.loginLink = this.page.locator("#login2")
        this.userNameInput = this.page.locator("#loginusername")
        this.passwordInput = this.page.locator("#loginpassword")
        this.loginButton = this.page.locator("button[onclick='logIn()']")
    }

    //action methods

    async clickOnLoginLink():Promise<void>     //Promise<void> this is optional
    {
        await this.loginLink.click()
    }

    async enterUserName(username:string):Promise<void>
    {
        await this.userNameInput.clear()
        await this.userNameInput.fill(username)
    }

    async enterPassword(password:string):Promise<void>
    {
        await this.passwordInput.clear()
        await this.passwordInput.fill(password)
    }

    async clickLoginButton():Promise<void>
    {
        await this.loginButton.click()
    }

    async performLogin(username:string, password:string):Promise<void>
    {
        await this.clickOnLoginLink()
        await this.enterUserName(username)
        await this.enterPassword(password)
        await this.clickLoginButton()
    }

}
