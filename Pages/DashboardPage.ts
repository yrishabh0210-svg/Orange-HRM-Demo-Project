 import { Page, Locator, expect } from "@playwright/test";

export class DashboardPage {

    readonly page: Page;
    readonly dashboardHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        this.dashboardHeading = page.locator("//div[@class='oxd-topbar-header-title']");
    }

    async verifyDashboard(): Promise<void> {
        await expect(this.dashboardHeading).toBeVisible();
    }
}