const {test, expect} = require ('@playwright/test')

// npx playwright test 10_keyboardevents.spec.js --headed 

test ('Keyboard Events Test', async function ({page}){

    // Navigate to Google homepage
    await page.goto('https://www.google.com/')

    // Type a search query into the search box
  //  await page.locator('textarea[name="q"]').type('Azilen Technologies')

    // Focus on the search box
    await page.locator('textarea[name="q"]').focus()

    // Simulate keyboard events to modify the search query
    await page.keyboard.type('Azilen Technologies ')

    // Move the cursor left by one position
    await page.keyboard.press('ArrowLeft')

    // Hold down the Shift key to start text selection
    await page.keyboard.down('Shift')

    // Move left to select 'Technologies'
    for (let i = 0; i < 'Technologies'.length; i++) {
        await page.keyboard.press('ArrowLeft')
    }

    // Release the Shift key to end text selection
    await page.keyboard.up('Shift')

    // Wait for 2 seconds to observe the selected text
    await page.waitForTimeout(2000)

    // Delete the selected text
    await page.keyboard.press('Backspace')


  /*  // Select all text in the search box
    await page.keyboard.press("Control+A")  

    // Copy the selected text
    await page.keyboard.press("Control+C")

    // Delete selected text
    await page.keyboard.press('Backspace') 

    // Paste the copied text back into the search box
    await page.keyboard.press("Control+V")

    // Press the Enter key to initiate the search
    //await page.keyboard.press('Enter')

    // Wait for 3 seconds to observe the search results
    //await page.waitForTimeout(3000)
*/

})