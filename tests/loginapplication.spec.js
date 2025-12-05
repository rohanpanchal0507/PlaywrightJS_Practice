const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginpage.js');
const HomePage = require('../pages/homepage.js');

// npx playwright test loginapplication.spec.js --headed

test('Login Application using POM', async ({ page }) => {

    // Navigate to Application
    await page.goto('https://freelance-learn-automation.vercel.app/login');

    // Login to 
    // Create LoginPage object
    const loginPage = new LoginPage(page);
    // Verify Login Page is displayed
    await loginPage.loginToApplication();

    // Verify Home Page
    // Create HomePage object
    const homePage = new HomePage(page);

    // Verify Manage Option is visible
    await homePage.VerifyManageOption();

    // Logout from Application
    await homePage.logoutFromApplication();

    // Verify Login Page is displayed after logout
    await loginPage.VerifyLoginPage();
})