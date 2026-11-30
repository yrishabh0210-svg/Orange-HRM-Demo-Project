 import { Page, Locator } from "@playwright/test";

export class DashboardPage {
    readonly page: Page;
    readonly dashboardHeading: Locator;
    readonly pimMenu: Locator;

    constructor(page: Page) {
        this.page = page;

        this.dashboardHeading = page.locator("//h6[@class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module']");

        this.pimMenu = page.locator("//span[text()='PIM']");
    }

    async verifyDashboard(): Promise<void> {
        await this.dashboardHeading.waitFor({state: "visible",timeout: 10000});
    }

    async verifyPIMMenu(): Promise<void> {
        await this.pimMenu.waitFor({state: "visible",timeout: 10000});
    }
}