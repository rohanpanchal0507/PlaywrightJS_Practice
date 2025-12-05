const {expect} = require('@playwright/test')

// Login Page Object Model Class
class LoginPage {
    // Constructor to initialize the page object
    constructor(page) {

        // Assigning the page object to the class property
        this.page = page;
        // Locators
        // Header locator
        this.header = "//h2[normalize-space()='Sign In']";
        // Username input field locator
        this.username = "#email1";
        // Password input field locator
        this.password = "//input[@placeholder='Enter Password']";
        // Login button locator
        this.loginButton = "//button[text()='Sign in']";

    }

    // Method to perform login action
    async loginToApplication() {

        // Fill in username and password, then click login button
        await this.page.fill(this.username, 'admin@email.com');
        await this.page.fill(this.password, 'admin@123');
        await this.page.click(this.loginButton);
    }

    // Method to verify that the login page is displayed by checking the visibility of the header
    async VerifyLoginPage() {
        // Assert that the header is visible
        await expect(this.page.locator(this.header)).toBeVisible();
    }
}

// Exporting the LoginPage class for use in other files
module.exports = LoginPage;