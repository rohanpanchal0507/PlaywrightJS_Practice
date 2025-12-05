// Importing necessary Playwright test functions
const { test, expect } = require('@playwright/test');

// Defining a test case for verifying error message on invalid login
// npx playwright test tests/4_verifyErrorMessage.spec.js --headed
// npx playwright test 4_verifyErrorMessage --headed

// Define the test case for verifying error message on invalid login
test('Verify Error Message', async function ({ page }) {

    // Step 1: Navigate to the OrangeHRM login page
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Step 2: Type "Admin" in the Username field with a slight delay (to simulate human typing)
    await page.getByPlaceholder("Username").type("Admin", { delay: 100 });

    // Step 3: Fill the Password field with an incorrect password "admin12" (for testing invalid login)
    await page.getByPlaceholder("Password").fill("admin12"); // Intentionally using wrong password

    // Step 4: Click the "Login" button using XPath to locate the button with the exact text "Login"
    await page.locator("//button[normalize-space()='Login']").click();

    // Step 5: Locate the error message that appears after the failed login
    // The error message is inside a <p> element with a class that contains "oxd-alert-content-text"
    const errorMessage = await page.locator("//p[contains(@class,'oxd-alert-content-text')]").textContent();

    // Step 6: Log the extracted error message for debugging purposes
    console.log("Error Message is:" + errorMessage);

    // Step 7: Assert that the error message contains the word "Invalid"
    // This checks whether the error message includes the string "Invalid"
    expect(errorMessage.includes("Invalid")).toBeTruthy();

    // Step 8: Assert that the error message exactly matches "Invalid credentials"
    // This checks if the error message matches the exact expected message
    expect(errorMessage == "Invalid credentials").toBeTruthy();
});
