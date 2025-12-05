import { test, expect } from '@playwright/test';

// Auto-generated test for branded browser
// Note: This test is generated to run in a branded browser environment
// such as Google Chrome or Microsoft Edge as specified in the Playwright config.
// The test performs a login and logout operation on the OrangeHRM demo site.
// TO generate Code: npx playwright codegen https://opensource-demo.orangehrmlive.com/web/index.php/auth/login -o ./tests/6_codegenBranded.spec.js --channel=chrome
// npx playwright test tests/6_codegenBranded.spec.js --headed --project="chrome"
// npx playwright test 6_codegenBranded --headed --project="chrome"

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();

  await page.getByRole('menuitem', { name: 'Logout' }).click();
});