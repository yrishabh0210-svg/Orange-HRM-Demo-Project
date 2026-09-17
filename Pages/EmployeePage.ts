 import { Page, Locator, expect } from "@playwright/test";

export class AddEmployeePage {

    readonly page: Page;
    readonly firstName: Locator;
    readonly middleName: Locator;
    readonly lastName: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstName = page.locator("//input[@name='firstName']");
        this.middleName = page.locator("//input[@name='middleName']");
        this.lastName = page.locator("//input[@name='lastName']");
        this.saveButton = page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space']");
    }

    async enterEmployeeDetails(firstName: string,middleName: string,lastName: string): Promise<void> {
        await this.firstName.fill(firstName);
        await this.middleName.fill(middleName);
        await this.lastName.fill(lastName);
    }

    

    async clickSave(): Promise<void> {
        await this.saveButton.click();
    }

    async verifyEmployeeCreated(): Promise<void> {
    console.log("Current URL:", this.page.url());
    console.log("Page Text:", await this.page.locator("body").innerText());
}

}