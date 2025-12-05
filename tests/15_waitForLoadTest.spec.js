const {test, expect} = require('@playwright/test');

// npx playwright test 15_waitForLoadTest.spec.js --headed

test('Working with Load Test', async ({page}) => {

    // Navigating to the login page
    await page.goto('https://freelance-learn-automation.vercel.app/login')

    // Clicking on the SignUp link
    await page.getByText('New User? SignUp').click();

    // Waiting for the network to be idle (all requests finished)
    // This ensures that all network requests have completed before proceeding
    await page.waitForLoadState('networkidle');

    // Counting the number of checkboxes on the SignUp page
    const count = await page.locator("//input[@type='checkbox']").count();

    // Validating that there are 8 checkboxes on the page
    expect(count).toBe(8);

})