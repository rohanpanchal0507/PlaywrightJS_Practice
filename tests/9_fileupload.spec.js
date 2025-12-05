const { test, expect } = require("@playwright/test")

// npx playwright test 9_fileupload.spec.js --headed --project=chrome

test('File Upload Test', async ({ page }) => {

    // Navigate to the file upload page
    await page.goto('https://the-internet.herokuapp.com/upload')

    // Upload the file
    // The file path is relative to the project directory
    await page.locator("#file-upload").setInputFiles(".\\uploads\\dummy-person-image.png")

    // Wait for 3 seconds to observe the file upload
    await page.waitForTimeout(3000)

    // Click the upload button
    await page.locator("#file-submit").click()

    // Assert that the file was uploaded successfully
    // Check for the presence of the success message
    await expect(page.locator("h3")).toHaveText("File Uploaded!")

})