// Importing Playwright's test and expect functions
const { test, expect } = require('@playwright/test');

// Defining viewport size for the tests
// npx playwright test tests/3_login.spec.js --project=chromium --headed
// npx playwright test 3_login --headed

// Set the viewport size for the test (simulating desktop size)
test.use({ viewport: { width: 1280, height: 800 } });

// Define the test case for validating a successful login
test('Valid Login', async function ({ page }) {

    // Step 1: Navigate to the OrangeHRM login page
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Step 2: Log the current viewport size (for debugging)
    console.log(await page.viewportSize().width);  // Log the width
    console.log(await page.viewportSize().height); // Log the height
    
    // Step 3: Type "Admin" in the Username field with a delay to simulate human typing
    await page.getByPlaceholder("Username").type("Admin", { delay: 100 });

    // Step 4: Fill the password field with "admin123"
    await page.locator("input[name='password']").fill("admin123");

    // Step 5: Click the Submit button using XPath
    // Uncomment this if the button has an accessible name "Login"
    // await page.getByRole("button", { name: "Login" }).click(); 
    await page.locator("//button[@type='submit']").click();  // XPath method

    // Step 6: Wait for the page to navigate to the dashboard (URL should contain "dashboard")
    await expect(page).toHaveURL(/dashboard/);

    // Step 7: Click on the profile picture (usually located in the top right corner)
    await page.getByAltText("profile picture").first().click();

    // Step 8: Click the "Logout" button in the profile dropdown to log out
    await page.getByText("Logout").click();

    // Step 9: Verify that after logging out, the URL changes back to the login page
    await expect(page).toHaveURL(/login/);

    // Optional Step: Artificial delay (not recommended for general use)
    // await page.waitForTimeout(2000); // Wait for 2 seconds (not recommended)
});
