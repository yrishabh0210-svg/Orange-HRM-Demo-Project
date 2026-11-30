 import { test, expect } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";

test.describe("OrangeHRM - Login Module", () => {

test("TC_001 - Verify OrangeHRM Login", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/",{waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    await expect(page).toHaveURL(/dashboard/);

});

test("TC_002 - Verify Login with Invalid Username", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("InvalidUser", "admin123");
    await expect(page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']")).toBeVisible();

});

test("TC_003 - Verify Login with Invalid Password", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "InvalidPassword");
    await expect(page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']")).toBeVisible();

});

test("TC_004 - Verify Login with Invalid Username and Password", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000 });
    const loginPage = new LoginPage(page);
    await loginPage.login("InvalidUser", "InvalidPassword");
    await expect(page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']")).toBeVisible();

});

test("TC_005 - Verify Login with Blank Username and Password", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("", "");
    await expect(page.locator("//span[text()='Required']").nth(0)).toBeVisible();
    await expect(page.locator("//span[text()='Required']").nth(1)).toBeVisible();

});

test("TC_006 - Verify Login with Blank Password", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});

    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "");
    await expect(page.locator("//span[text()='Required']").nth(0)).toBeVisible();

});

test("TC_007 - Verify Login with Blank Username", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});

    const loginPage = new LoginPage(page);
    await loginPage.login("", "admin123");
    await expect(page.locator("//span[text()='Required']").nth(0)).toBeVisible();

});

test("TC_008 - Verify Password Field is Masked", async ({ page }) => {

    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});

    const loginPage = new LoginPage(page);
    await expect(loginPage.password).toHaveAttribute("type", "password");
});

});