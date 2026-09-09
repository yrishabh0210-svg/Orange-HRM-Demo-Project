 import { test } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { LeavePage } from "../Pages/LeavePage";
import { testData } from "../Utils/testData";

test("OrangeHRM Apply Leave Test", async ({ page }) => {

    // Login
    await page.goto("https://opensource-demo.orangehrmlive.com/");

    const loginPage = new LoginPage(page);

    await loginPage.login( testData.login.username, testData.login.password);

    // Leave
    const leavePage = new LeavePage(page);

    await leavePage.clickLeave();
    await leavePage.clickApplyLeave();

    await leavePage.selectLeaveType(testData.leave.leaveType);

    await leavePage.enterFromDate(testData.leave.fromDate);

    await leavePage.enterToDate(testData.leave.toDate);

    await leavePage.enterComments(testData.leave.comments);

    await leavePage.clickApply();
});