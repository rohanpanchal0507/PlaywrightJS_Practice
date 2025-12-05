const {test, expect} = require ('@playwright/test')

// npx playwright test 8_mousehover.spec.js --headed --project=chrome

test('Mouse Hover Test', async function ({page}) {

    // Open URL
    await page.goto('https://freelance-learn-automation.vercel.app/login')

    // Login Steps
    await page.getByPlaceholder('Enter Email').type('admin@email.com')
    await page.getByPlaceholder('Enter Password').type('admin@123')

    // Click Sign in button
    await page.getByRole('button', {name: 'Sign in'}).click()

    // Mouse Hover on Manage menu and click on Manage Courses
    await page.locator("//span[text()='Manage']").hover({force: true})

    // Click on Manage Courses
    await page.locator("//a[normalize-space()='Manage Courses']").click()

    // Wait for 3 seconds
    await page.waitForTimeout(3000)
})
