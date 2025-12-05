const {test, expect} = require('@playwright/test'); 

// npx playwright test 12_handlealert.spec.js --headed

test.skip('Handle JS Alert Test', async ({page}) => {

    // Visiting the webpage with JavaScript alerts
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Setting up a listener for the 'dialog' event to handle the alert
    page.on('dialog', async (dialog) => {

        // Validating the alert type and message
        expect(dialog.type()).toContain('alert');
        // Checking the alert message content
        expect(dialog.message()).toBe('I am a JS Alert');
        // Accepting the alert
        await dialog.accept();
        // Optional: Log the alert message
        console.log('Alert message: ' + dialog.message());
    })

    // Triggering the JavaScript alert by clicking the button
    await page.locator("//button[text()='Click for JS Alert']").click();

})

test.skip('Handle JS Confirm Test', async ({page}) => {

    // Visiting the webpage with JavaScript alerts
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Setting up a listener for the 'dialog' event to handle the alert
    page.on('dialog', async (dialogWindow) => {

        // Validating the alert type and message
        expect(dialogWindow.type()).toContain('confirm');
        // Checking the alert message content
        expect(dialogWindow.message()).toBe('I am a JS Confirm');
        // Dismissing the alert
        await dialogWindow.dismiss(); //await dialogWindow.accept(); if you want to accept
        // Optional: Log the alert message
        console.log('Alert message: ' + dialogWindow.message());
    })

    // Triggering the JavaScript alert by clicking the button
    await page.locator("//button[text()='Click for JS Confirm']").click();

})

test('Handle JS Prompt Test', async ({page}) => {

    // Visiting the webpage with JavaScript alerts
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Setting up a listener for the 'dialog' event to handle the alert
    page.on('dialog', async (dialogWindow) => {

        // Validating the alert type and message
        expect(dialogWindow.type()).toContain('prompt');
        // Optional: Log the alert message
        console.log('Alert message: ' + dialogWindow.message());
        // Checking the alert message content
        expect(dialogWindow.message()).toBe(dialogWindow.message()); //('I am a JS Prompt');
        // Dismissing the alert
        await dialogWindow.accept('Azilen Technologies'); //await dialogWindow.dismiss(); if you want to dismiss
        
    })

    // Triggering the JavaScript alert by clicking the button
    await page.locator("//button[text()='Click for JS Prompt']").click();

    await page.waitForTimeout(3000);

})