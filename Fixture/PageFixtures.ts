 import { test as base } from "@playwright/test";

import { LoginPage } from "../Pages/LoginPage";
import { DashboardPage } from "../Pages/DashboardPage";
import { PIMPage } from "../Pages/PIMPage";
import { AddEmployeePage } from "../Pages/EmployeePage";
import { LeavePage } from "../Pages/LeavePage";

type Pages = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    pimPage: PIMPage;
    addEmployeePage: AddEmployeePage;
    leavePage: LeavePage;
};

export const test = base.extend<Pages>({loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    dashboardPage: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },

    pimPage: async ({ page }, use) => {
        await use(new PIMPage(page));
    },

    addEmployeePage: async ({ page }, use) => {
        await use(new AddEmployeePage(page));
    },

    leavePage: async ({ page }, use) => {
        await use(new LeavePage(page));
    }

});

export { expect } from "@playwright/test";