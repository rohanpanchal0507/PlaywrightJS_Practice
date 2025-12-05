// Importing necessary Playwright test functions
const { test, expect } = require('playwright/test');

// Defining a simple test suite with multiple test cases
// npx playwright test tests/1_sample.spec.js --headed
// When only run a single test: npx playwright test 1_sample -g "My Sixth test" --headed / npx playwright test -g "My Sixth test" --headed

// Test 1: Simple addition check
test('My First test', async function ({ page }) {
    // Expecting 1 + 1 to equal 2
    expect(1 + 1).toBe(2);
});

// Test 2: Skipped test (this test will be skipped and not run)
test.skip("My second test", async function ({ page }) {
    // Expecting 2 + 2 to equal 3 (this is intentionally incorrect for demonstration)
    expect(2 + 2).toBe(3);
});

// Test 3: Checking float value in addition (e.g., 6.0 should be treated as equal to 6)
test("My Third test", async function ({ page }) {
    // Expecting 3 + 3 to be 6.0 (Javascript will treat 6 and 6.0 as equal)
    expect(3 + 3).toBe(6.0);
});

// Test 4: String assertions
test("My Fourth Test", async function ({ page }) {
    // Expecting "Rohan Panchal" to contain the substring "Panchal"
    expect("Rohan Panchal").toContain("Panchal");

    // Expecting the value 'true' to be truthy (truthy values are any values that are not falsy)
    expect(true).toBeTruthy();
});

// Test 5: Using .includes() method to check substring existence
test("My Fifth Test", async function ({ page }) {
    // Expecting the string "Rohan Panchal" to include the substring "Panchal"
    expect("Rohan Panchal".includes("Panchal1")).toBeFalsy();
});

// Test 6: Incorrect substring check (this will fail because "Rohan Panchal" does include "Panchal")
test.skip("My Sixth Test", async function ({ page }) {
    // Expecting the string "Rohan Panchal" to NOT include the substring "Panchal" (which is incorrect)
    expect("Rohan Panchal".includes("Panchal")).toBeFalsy();
});
