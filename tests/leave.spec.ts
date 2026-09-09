 import { test } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { LeavePage } from "../Pages/LeavePage";

test("OrangeHRM Apply Leave Test", async ({ page }) => {

    // Login
    await page.goto("https://opensource-demo.orangehrmlive.com/");

    const loginPage = new LoginPage(page);
    
    await loginPage.login("Admin","admin123");

    // Leave
    const leavePage = new LeavePage(page);

    await leavePage.clickLeave();

    await leavePage.clickApplyLeave();

    await leavePage.selectLeaveType("CAN - Bereavement");

    await leavePage.enterFromDate("2026-09-10");

    await leavePage.enterToDate("2026-09-11");

    await leavePage.enterComments("Leave application for personal work");

    await leavePage.clickApply();
});