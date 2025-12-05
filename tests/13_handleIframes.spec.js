const {test, expect} = require('@playwright/test');

// npx playwright test 13_handleIframes.spec.js --headed

test('Handle Iframe Test', async ({page}) => {

    await page.goto('https://docs.oracle.com/javase/8/docs/api/');

    const iframe = await page.frameLocator("//frame[@name='packageListFrame']");

    await iframe.locator('//a[text()="java.applet"]').click();

    await page.pause();


})