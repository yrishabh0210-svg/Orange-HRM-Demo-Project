 import { Page, Locator } from "@playwright/test";

export class PIMPage {

    readonly page: Page;
    readonly pimMenu: Locator;
    readonly addEmployee: Locator;

    constructor(page: Page) {
        this.page = page;

        this.pimMenu = page.locator("//a[@href='/web/index.php/pim/viewPimModule']");
        this.addEmployee = page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--secondary']");
    }

    async clickPIM(): Promise<void> {
        await this.pimMenu.click();
    }

    async clickAddEmployee(): Promise<void> {
        await this.addEmployee.click();
    }
}