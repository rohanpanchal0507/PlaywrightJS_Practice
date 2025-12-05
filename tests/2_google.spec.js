// Importing necessary Playwright test functions
const { test, expect } = require('playwright/test');

// Defining a test case to verify the title of Google's homepage
// npx playwright test tests/2_google.spec.js --headed

// Define the test case to verify the application title
test('Verify Application Title', async function ({ page }) {
    
    // Navigate to Google's homepage
    await page.goto("https://google.com");

    // Fetch the current URL of the page and store it in a variable
    const url = await page.url();
    // Log the current URL to the console for debugging purposes
    console.log("URL of this page: " + url);

    // Fetch the page title (the <title> tag content)
    const title = await page.title();
    // Log the page title to the console to confirm it's the expected one
    console.log("Title of the page is: " + title);

    // Assertion to verify that the page title is exactly "Google"
    // If the title does not match "Google", the test will fail
    await expect(page).toHaveTitle("Google");

    // The below line is commented out. If uncommented, it would fail the test
    // because the title of the Google page is not "Yahoo"
    // await expect(page).toHaveTitle("Yahoo");
});
