 import { Page, Locator } from "@playwright/test";

export class LeavePage {

    readonly page: Page;
    readonly leaveMenu: Locator;
    readonly applyLeave: Locator;
    readonly leaveType: Locator;
    readonly fromDate: Locator;
    readonly toDate: Locator;
    readonly comments: Locator;
    readonly applyButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.leaveMenu = page.locator( "//a[@href='/web/index.php/leave/viewLeaveModule']" ); 

        this.applyLeave = page.locator( "//div[@class='oxd-topbar-body']//a[normalize-space()='Apply']");

        this.leaveType = page.locator("//label[normalize-space()='Leave Type']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(@class,'oxd-select-text')]").first()

        this.fromDate = page.locator("//label[normalize-space()='From Date']/ancestor::div[contains(@class,'oxd-input-group')]//input");

        this.toDate = page.locator("//label[normalize-space()='To Date']/ancestor::div[contains(@class,'oxd-input-group')]//input");

        this.comments = page.locator("textarea");

        this.applyButton = page.locator("//button[normalize-space()='Apply']");
    }

    async clickLeave(): Promise<void> {
        await this.leaveMenu.click();
    }

    async clickApplyLeave(): Promise<void> {
        await this.applyLeave.click();
    }

    // async selectLeaveType(leaveType: string): Promise<void> {
    //     await this.leaveType.click();

    //     await this.page.getByText(leaveType, { exact: true }).click();
    // }
async selectLeaveType(leaveType: string): Promise<void> {

    await this.page.locator(".oxd-form-loader").waitFor({state: "hidden",timeout: 10000});
    
    await this.leaveType.waitFor({state: "visible",timeout: 10000 });

    await this.leaveType.click();

    await this.page.getByText(leaveType, { exact: true }).click();
}

    async enterFromDate(date: string): Promise<void> {
        await this.fromDate.fill(date);
    }

    async enterToDate(date: string): Promise<void> {
        await this.toDate.fill(date);
    }

    async enterComments(comment: string): Promise<void> {
        await this.comments.fill(comment);
    }

    async clickApply(): Promise<void> {
        await this.applyButton.click();
    }
}