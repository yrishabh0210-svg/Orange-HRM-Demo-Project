import { test } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { PIMPage } from "../Pages/PIMPage";
import { AddEmployeePage } from "../Pages/EmployeePage";

test("OrangeHRM Add Employee Test", async ({ page }) => {

    // Login
    await page.goto("https://opensource-demo.orangehrmlive.com/");

    const loginPage = new LoginPage(page);

    await loginPage.login("Admin","admin123");

    // PIM
    const pimPage = new PIMPage(page);

    await pimPage.clickPIM();
    await pimPage.clickAddEmployee();

    // Add Employee
    const addEmployeePage = new AddEmployeePage(page);

    await addEmployeePage.enterEmployeeDetails("Rishabh","Yadav", "Automation");

    await addEmployeePage.clickSave();

    // Verify
    await addEmployeePage.verifyEmployeeCreated();
});