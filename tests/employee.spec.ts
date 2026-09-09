import { test } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { PIMPage } from "../Pages/PIMPage";
import { AddEmployeePage } from "../Pages/EmployeePage";
import { testData } from "../Utils/testData";

test("OrangeHRM Add Employee Test", async ({ page }) => {

    // Login
    await page.goto("https://opensource-demo.orangehrmlive.com/");

    const loginPage = new LoginPage(page);

    await loginPage.login(testData.login.username,testData.login.password);

    // PIM
    const pimPage = new PIMPage(page);

    await pimPage.clickPIM();
    await pimPage.clickAddEmployee();

    // Add Employee
    const employeePage = new AddEmployeePage(page);

    await employeePage.enterEmployeeDetails(testData.employee.firstName,testData.employee.middleName,testData.employee.lastName);

    await employeePage.clickSave();

    await employeePage.verifyEmployeeCreated();
});