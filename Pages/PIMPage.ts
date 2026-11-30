import { Page, Locator } from "@playwright/test";

export class PIMPage {
    readonly page: Page;
    readonly pimMenu: Locator;
    readonly pimHeading: Locator;
    readonly employeeList: Locator;
    readonly employeeName: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly employeeId: Locator;
    readonly addEmployeeButton: Locator;
    readonly addEmployeeHeading: Locator;
    constructor(page: Page) {
        this.page = page;
        this.pimMenu = page.locator("//span[text()='PIM']");
        this.pimHeading = page.locator("//h6[@class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module']");
        this.employeeList = page.locator("//a[text()='Employee List']");
        this.employeeName = page.locator("//div[@class='oxd-autocomplete-wrapper']//input").nth(0);
        this.searchButton = page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space']");
        this.resetButton = page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--ghost']");
        this.employeeId = page.locator("//input[@class='oxd-input oxd-input--active']").nth(1);
        this.addEmployeeButton = page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--secondary']");
        this.addEmployeeHeading = page.locator("//h6[@class='oxd-text oxd-text--h6 orangehrm-main-title']");
    }

    async clickPIM(): Promise<void> {
        await this.pimMenu.click();
    }

    async verifyPIMPage(): Promise<void> {
        await this.pimHeading.waitFor({state: "visible",timeout: 10000});
    }

    async verifyEmployeeList(): Promise<void> {
    await this.employeeList.waitFor({state: "visible",timeout: 10000});
}

async verifyEmployeeNameField(): Promise<void> {
    await this.employeeName.waitFor({state: "visible",timeout: 10000});
}

async verifySearchButton(): Promise<void> {
    await this.searchButton.waitFor({state: "visible",timeout: 10000});
}

async verifyResetButton(): Promise<void> {
    await this.resetButton.waitFor({state: "visible",timeout: 10000});
}
async searchEmployeeByName(name: string): Promise<void> {
    await this.employeeName.fill(name);
    await this.searchButton.click();
}

async searchEmployeeById(employeeId: string): Promise<void> {
    await this.employeeId.fill(employeeId);
    await this.searchButton.click();
}

async verifyAddEmployeeButton(): Promise<void> {
    await this.addEmployeeButton.waitFor({state: "visible",timeout: 10000});
}

async navigateToAddEmployee(): Promise<void> {
    await this.addEmployeeButton.click();
    await this.page.waitForLoadState("domcontentloaded", {timeout: 30000});
}

async verifyAddEmployeeHeading(): Promise<void> {
    await this.addEmployeeHeading.waitFor({state: "visible",timeout: 10000});
}





}





















































