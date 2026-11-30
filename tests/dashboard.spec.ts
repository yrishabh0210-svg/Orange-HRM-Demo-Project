 import { test } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { DashboardPage } from "../Pages/DashboardPage";

test.describe("OrangeHRM - Dashboard Module", () => {

test("TC_009 - Verify Dashboard Page Opens After Successful Login", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});

    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.verifyDashboard();

});

test("TC_010 - Verify Dashboard Heading is Displayed", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});

    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.verifyDashboard();
    const headingText = await dashboardPage.dashboardHeading.textContent();
    console.log("Dashboard Heading:", headingText);

});

test("TC_011 - Verify Dashboard PIM Menu is Displayed", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.verifyPIMMenu();

});

});