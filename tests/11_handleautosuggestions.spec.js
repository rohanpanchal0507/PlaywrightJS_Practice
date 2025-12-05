const {test,expect} = require ('@playwright/test')

// npx playwright test 11_handleautosuggestions.spec.js --headed

test.skip ('Handle Auto-suggestions Test using keyboard', async ({page}) =>{

    // Visiting Google website
    await page.goto('https://www.google.com/') 

    // Typing Azilen Technologies in search box
    await page.locator('textarea[name="q"]').fill('Azilen Technologies')

    // Waiting for auto-suggestions to appear
    await page.waitForSelector("//li[@role='presentation']")

    await page.waitForTimeout(2000)

    // Navigating to 2nd option in auto-suggestions using Arrow Down key
    await page.keyboard.press('ArrowDown')

    await page.keyboard.press('ArrowDown')

    await page.waitForTimeout(2000)

    // Selecting the option using Enter key
    await page.keyboard.press('Enter')

    await page.waitForTimeout(3000)


})

test('Handle Auto-suggestions Test using loop', async ({page}) =>{

    // Visiting Google website
    await page.goto('https://www.google.com/')

    // Typing Azilen Technologies in search box
    await page.locator('textarea[name="q"]').fill('Azilen Technologies')

    // Waiting for auto-suggestions to appear
    await page.waitForSelector("//li[@role='presentation']")

    // Getting all the auto-suggestion options
    const element = await page.$$("//li[@role='presentation']")

    // Looping through each option and clicking on the one which contains 'careers' text
    for (let i=0; i<element.length; i++){

        // Getting the text content of each auto-suggestion option
        const text = await element[i].textContent()

        // Checking if the text contains 'careers'
        if(text.includes('careers')){
            
            // Clicking on the option which contains 'careers' text
            await page.waitForTimeout(2000)
            await element[i].click()
            break;
        }
    }
await page.waitForTimeout(3000)

})