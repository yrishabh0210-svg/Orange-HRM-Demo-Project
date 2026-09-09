 import { test, expect } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { testData } from "../Utils/testData";

test("OrangeHRM Login and Dashboard Test", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/");

    const loginPage = new LoginPage(page);

    await loginPage.login(testData.login.username,testData.login.password);

    await expect(page).toHaveURL(/dashboard/);
});