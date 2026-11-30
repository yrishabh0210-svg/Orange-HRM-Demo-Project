 import { Page, Locator } from "@playwright/test";

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator("//input[@name='username']");
        this.password = page.locator("//input[@name='password']");
        this.loginButton = page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--main orangehrm-login-button']");
    }

    async login(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}