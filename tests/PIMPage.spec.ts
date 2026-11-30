 import { test,expect } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { PIMPage } from "../Pages/PIMPage";

test.describe("OrangeHRM - PIM Module", () => {
    
test("TC_012 - Verify PIM Page Opens", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});

    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.verifyPIMPage();

});

test("TC_013 - Verify Employee List is Displayed", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});

    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.verifyEmployeeList();

});

test("TC_014 - Verify Employee Name Search Field", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.verifyEmployeeNameField();

});

test("TC_015 - Verify Employee Name Can Be Typed", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.employeeName.click();
    await pimPage.employeeName.fill("Paul");

});

test("TC_016 - Verify Search Button is Displayed", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.verifySearchButton();

});

test("TC_017 - Verify Reset Button is Displayed", async ({ page }) => {
    test.setTimeout(60000);

    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.verifyResetButton();

});

test("TC_018 - Search Employee by Employee Name", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.searchEmployeeByName("Paul");

});

test("TC_019 - Search Employee by Employee ID", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.searchEmployeeById("0001");

});

test("TC_020 - Verify Add Employee Button is Displayed", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.verifyAddEmployeeButton();

});

test("TC_021 - Navigate to Add Employee Page", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.navigateToAddEmployee();
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee");

});

test("TC_022 - Verify Add Employee Page Heading", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://opensource-demo.orangehrmlive.com/", {waitUntil: "domcontentloaded",timeout: 60000});
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    const pimPage = new PIMPage(page);
    await pimPage.clickPIM();
    await pimPage.navigateToAddEmployee();
    await pimPage.verifyAddEmployeeHeading();
    const headingText = await pimPage.addEmployeeHeading.textContent();
     console.log("Page Heading:", headingText);

});

});