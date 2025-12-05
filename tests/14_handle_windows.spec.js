const { test, expect } = require('@playwright/test');

// npx playwright test 14_handle_windows.spec.js --headed

test('Handle Iframe Test', async ({ browser }) => {

    // Creating a new browser context and page
    const context = await browser.newContext();
    // Creating a new page in the context
    const page = await context.newPage();

    // Navigating to the login page
    await page.goto('https://freelance-learn-automation.vercel.app/login');

    // Clicking on the Facebook login link which opens a new window
    const [newPage] = await Promise.all([
        // Waiting for the new page event to be fired
        context.waitForEvent('page'),
        // Clicking on the Facebook login link
        await page.locator("(//a[contains(@href,'facebook')])[1]").click()
    ]);

    // Filling the email field in the new window
    await newPage.locator("(//input[@name='email'])[2]").fill('rohan@gmail.com')

    // Closing the new window
    await newPage.close();

    // Filling the email field in the original page
    await page.locator('#email').fill('admin@gmail.com')

    // Waiting for 3 seconds to observe the actions
    await page.waitForTimeout(3000)


})
