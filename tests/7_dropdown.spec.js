const { test, expect } = require('@playwright/test')

// npx playwright test tests/7_dropdown.spec.js --headed
// npx playwright test 7_dropdown --headed

test('Select Values From Dropdown', async function ({ page }) {
    // Open URL
    await page.goto('https://freelance-learn-automation.vercel.app/signup')

    // Select Value from Dropdown using label (visible text)
    await page.locator('#state').selectOption({ label: 'Goa' })

    // Wait for 2 seconds
    //await page.waitForTimeout(2000)

    // Select Value from Dropdown using value 
    await page.locator('#state').selectOption({ value: 'Gujarat' })

    // Wait for 1 seconds
    //await page.waitForTimeout(1000)

    // Select Value from Dropdown using index(position)
    await page.locator('#state').selectOption({ index: 10 })

    // Wait for 3 seconds
    await page.waitForTimeout(3000)

    /*  // Get all the dropdown values and verify a value
      const value = await page.locator('#state').textContent()
      // Print all the dropdown values
      console.log("All Dropdown values are: " + value)
  
      // Check if "Uttar Pradesh" is present in the dropdown values
      await expect(value.includes("Uttar Pradesh")).toBeTruthy()
  */

    // Get all the dropdown values and verify a value using for loop
    // Get the dropdown element
    let state = await page.$('#state')
    // Get all the options under dropdown
    let allELement = await state.$$('option')

    // Initialize ddStatus variable
    let ddStatus = false

    // Iterate through each option
    for (let i = 0; i < allELement.length; i++) {
        // Get each option element
        let element = await allELement[i]
        // Get the text content of each option
        let value = await element.textContent()

        // Print each dropdown value
        console.log("Dropdown Value using for loop: " + value)

        // Check if the value is 'Rajasthan'
        if (value.includes('Rajasthan')) {
            ddStatus = true
            break;
        }

    }

    // Verify if 'Rajasthan' is present in the dropdown values
    await expect(ddStatus).toBeTruthy()

    // Select Multiple Values from Multi-Select Dropdown
    await page.locator("#hobbies").selectOption(['Playing', 'Swimming'])

    // Wait for 3 seconds
    await page.waitForTimeout(3000)

})