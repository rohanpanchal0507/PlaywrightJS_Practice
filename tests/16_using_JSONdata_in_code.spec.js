const { test, expect } = require('@playwright/test');
const testdata = JSON.parse(JSON.stringify(require("../testdata_login.json"))); // Corrected JSON.parse()

// npx playwright test 16_using_JSONdata_in_code.spec.js --headed

test.describe("Data Driven Tests - Using JSON Data in Code", function () {
    // Loop over each dataset in the testdata
    for (const dataSet of testdata) {
        test.describe(`Login with user: ${dataSet.id}`, function () {
            // Define a test for each dataset
            test('Using JSON Data in Test', async ({ page }) => {
                // Navigate to the login page
                await page.goto('https://freelance-learn-automation.vercel.app/login');

                // Fill in the username and password fields using data from the current JSON dataset
                await page.locator('//input[@id="email1"]').fill(dataSet.username);
                await page.locator('//input[@id="password1"]').fill(dataSet.password);

                // Submit the login form
                await page.locator('//button[@type="submit"]').click();

                // You can add some expectation here to verify login success, e.g., checking for a successful login page or an element.
                // For example:
                // await expect(page.locator('some-element-on-dashboard')).toBeVisible();
            });
        });
    }
});
