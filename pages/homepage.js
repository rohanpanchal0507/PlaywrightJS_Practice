const {expect} = require('@playwright/test')

// Home Page Object Model Class
class HomePage {

    // Constructor to initialize the page object
    constructor(page) {

        // Assigning the page object to the class property
        // Locators
        this.page = page;
        // Manage option locator
        this.manageoption = "//span[normalize-space()='Manage']"
        // Menu locator
        this.menu = "//img[@alt='menu']";
        // Logout option locator
        this.logoutoption = "//button[normalize-space()='Sign out']";
    }

    // Method to verify that the Manage option is visible on the Home Page
    async VerifyManageOption() {

        // Assert that the Manage option is visible
        await expect(this.page.locator(this.manageoption)).toBeVisible();
    }

    // Method to perform logout action from the application
    async logoutFromApplication() {

        // Click on menu and then click on logout option
        await this.page.click(this.menu);
        // Click on Logout option
        await this.page.click(this.logoutoption);
    }
}

// Exporting the HomePage class for use in other files
module.exports = HomePage;