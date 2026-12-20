import { test as setup, expect } from '@playwright/test';
import Login from '../pages/Login';
import loginData from '../test-data/login-data.json';
import { UserData } from '../interfaces/User';

//https://medium.com/@playwrightmasters.in/data-driven-testing-in-playwright-using-json-and-external-files-857af66e0661

const logins: UserData[] = loginData;

for (const user of logins) {
        // Need to replace username and password with values from environment variables
        const username = process.env[user.username];
        const password = process.env[user.password];
        
        if (!username || !password) {
            throw new Error(`Environment variables for user ${user.username} are not set.`);
        };

        for (const company of user.companies) {
            setup(`${user.testName} - ${company}`, async ({ page, baseURL }) => {
                if (!baseURL) {
                    throw new Error('Playwright baseURL must be configured for auth setup.');
                }

                // Perform authentication steps. Replace these actions with your own.
                await page.goto(baseURL);
                const login = new Login(page);
                await login.loginUser(company, username, password, false);

              // Wait for the final URL to ensure that the cookies are actually set.
                await expect(page, "Logged in successfully").toHaveURL(/dashboard/);

                // Save the storage state to a file named after the user's role, username, and company.
                await page.context().storageState({ path: user.userRole + user.username + company + '.json' });
            });
        }
};

