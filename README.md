# Playwright JavaScript Test Automation Project

## 📋 Overview

This is a comprehensive test automation project built with **Playwright** and **JavaScript**, demonstrating various web automation techniques and best practices. The project includes a wide range of test scenarios covering common web interactions such as login flows, form handling, dropdowns, alerts, iframes, file uploads, keyboard events, and multi-window operations.

The project follows industry-standard practices including:
- **Page Object Model (POM)** design pattern for maintainable test code
- **Data-Driven Testing** using JSON files
- **Allure Reporting** for detailed test execution reports
- **HTML Reports** with screenshots and videos for failed tests
- Parallel test execution for faster feedback

## 🎯 Purpose

This project serves as:
- A learning resource for Playwright automation with JavaScript
- A demonstration of various web automation scenarios
- A template for building production-ready test automation frameworks
- A reference implementation of testing best practices

## 🏗️ Project Architecture

### Project Structure

```
PlaywrightJS_Practice/
│
├── pages/                          # Page Object Model classes
│   ├── loginpage.js               # Login page object
│   └── homepage.js                # Home page object
│
├── tests/                          # Test specification files
│   ├── 1_sample.spec.js           # Sample tests (basic assertions)
│   ├── 2_google.spec.js           # Google search tests
│   ├── 3_login.spec.js            # Login functionality tests
│   ├── 4_verifyErrorMessage.spec.js   # Error validation tests
│   ├── 5_codegen.spec.js          # Code generator tests
│   ├── 6_codegenBranded.spec.js   # Branded browser tests
│   ├── 7_dropdown.spec.js         # Dropdown handling tests
│   ├── 8_mousehover.spec.js       # Mouse hover interactions
│   ├── 9_fileupload.spec.js       # File upload tests
│   ├── 10_keyboardevents.spec.js  # Keyboard event handling
│   ├── 11_handleautosuggestions.spec.js  # Auto-suggestions tests
│   ├── 12_handlealert.spec.js     # JavaScript alert handling
│   ├── 13_handleIframes.spec.js   # iFrame handling tests
│   ├── 14_handle_windows.spec.js  # Multi-window handling
│   ├── 15_waitForLoadTest.spec.js # Wait strategies
│   ├── 16_using_JSONdata_in_code.spec.js  # Data-driven tests
│   └── loginapplication.spec.js   # Login with POM
│
├── uploads/                        # Test files for upload scenarios
│   └── dummy-person-image.png     # Sample upload file
│
├── allure-results/                 # Allure test results (auto-generated)
├── allure-report/                  # Allure HTML reports (auto-generated)
├── playwright-report/              # Playwright HTML reports (auto-generated)
├── test-results/                   # Test execution artifacts (auto-generated)
│
├── testdata.json                   # Test data for single user
├── testdata_login.json            # Test data for multiple users
├── playwright.config.js           # Playwright configuration
└── package.json                    # Project dependencies and metadata
```

### Key Components

#### 1. **Page Objects (`pages/` directory)**
- **loginpage.js**: Encapsulates login page elements and actions
- **homepage.js**: Encapsulates home page elements and actions

These classes follow the Page Object Model pattern to separate test logic from page-specific code, making tests more maintainable and reusable.

#### 2. **Test Specifications (`tests/` directory)**
Contains 16+ test files covering:
- Basic test assertions and syntax
- Login/Logout workflows
- Form interactions (dropdowns, text inputs)
- File uploads
- Keyboard and mouse events
- Alert and dialog handling
- iFrame interactions
- Multi-window/tab handling
- Auto-suggestions and dynamic content
- Data-driven testing with JSON

#### 3. **Test Data Files**
- **testdata.json**: Single user test data with nested objects
- **testdata_login.json**: Array of multiple user credentials for data-driven tests

#### 4. **Configuration**
- **playwright.config.js**: Centralized configuration for browsers, viewports, reporters, and test settings

## 🔄 Project Flow

### Test Execution Flow

```
1. Test Initialization
   ↓
2. Playwright Config Loaded (playwright.config.js)
   ↓
3. Browser Context Created (Chromium/Firefox/WebKit)
   ↓
4. Test File Execution
   ├── Simple Tests (Direct assertions)
   ├── POM-based Tests (Using page objects)
   └── Data-Driven Tests (Using JSON data)
   ↓
5. Test Actions Performed
   ├── Navigation
   ├── Element Interactions
   ├── Assertions
   └── Wait Strategies
   ↓
6. Test Results Captured
   ├── Screenshots (on failure)
   ├── Videos (on failure)
   └── Traces (on retry)
   ↓
7. Reports Generated
   ├── HTML Report (Playwright native)
   └── Allure Report (detailed)
```

### Page Object Model Flow

```
Test Spec → Page Object → Browser Actions → Application
    ↑                                           ↓
    └──────────── Assertions ←─────────────────┘
```

**Example: Login Flow with POM**
```
loginapplication.spec.js
    ↓
Creates LoginPage instance
    ↓
Calls loginToApplication() method
    ↓
LoginPage interacts with browser
    ↓
Creates HomePage instance
    ↓
Verifies home page elements
    ↓
Performs logout
    ↓
Verifies login page displayed
```

### Data-Driven Test Flow

```
1. Load JSON data file (testdata_login.json)
   ↓
2. Parse JSON into JavaScript object
   ↓
3. Loop through each data set
   ↓
4. Execute test with current data set
   ↓
5. Repeat for all data sets
   ↓
6. Generate consolidated report
```

## ⚙️ Preconditions

### System Requirements

- **Operating System**: Windows, macOS, or Linux
- **Node.js**: Version 16 or higher
- **npm**: Version 7 or higher (comes with Node.js)
- **Git**: For version control (optional but recommended)

### Browser Requirements

Playwright will automatically download and manage browser binaries:
- Chromium
- Firefox
- WebKit (Safari engine)

### Knowledge Prerequisites

- Basic JavaScript knowledge
- Understanding of async/await
- Familiarity with command-line interface
- Basic understanding of web technologies (HTML, CSS, DOM)

## 📦 Code Repository Details

### Repository Information

- **Repository Name**: PlaywrightJS_Practice
- **Owner**: rohanpanchal0507
- **Current Branch**: main
- **Repository Type**: Git

### Cloning the Repository

```bash
# Clone via HTTPS
git clone https://github.com/rohanpanchal0507/PlaywrightJS_Practice.git

# Clone via SSH (if configured)
git clone git@github.com:rohanpanchal0507/PlaywrightJS_Practice.git

# Navigate to project directory
cd PlaywrightJS_Practice
```

### Repository Structure Highlights

- **tests/**: All test specifications organized by functionality
- **pages/**: Page Object Model classes for reusable page interactions
- **testdata*.json**: External test data files for data-driven testing
- **playwright.config.js**: Configuration for test execution
- **package.json**: Dependencies and project metadata

## 🚀 Installation & Setup

### Step 1: Install Node.js

Download and install Node.js from [nodejs.org](https://nodejs.org/)

Verify installation:
```bash
node --version
npm --version
```

### Step 2: Clone or Download the Project

```bash
git clone https://github.com/rohanpanchal0507/PlaywrightJS_Practice.git
cd PlaywrightJS_Practice
```

### Step 3: Install Dependencies

```bash
npm install
```

This will install:
- `@playwright/test` (v1.57.0) - Playwright test runner
- `playwright` (v1.57.0) - Playwright library
- `allure-playwright` (v3.4.3) - Allure reporter integration
- `@types/node` - TypeScript definitions for Node.js

### Step 4: Install Playwright Browsers

```bash
npx playwright install
```

This downloads the required browser binaries (Chromium, Firefox, WebKit).

### Step 5: Verify Installation

Run a sample test to verify everything is set up correctly:

```bash
npx playwright test tests/1_sample.spec.js
```

## 💻 Usage

### Running Tests

#### Run All Tests

```bash
# Run all tests in headless mode
npx playwright test

# Run all tests in headed mode (visible browser)
npx playwright test --headed
```

#### Run Specific Test File

```bash
# Run specific test file
npx playwright test tests/3_login.spec.js

# Run with headed mode
npx playwright test tests/3_login.spec.js --headed

# Shorter syntax (file name without path)
npx playwright test 3_login --headed
```

#### Run Specific Test by Name

```bash
# Run a specific test by grep pattern
npx playwright test -g "My Sixth test" --headed

# Run specific test from a specific file
npx playwright test 1_sample -g "My Sixth test" --headed
```

#### Run Tests by Project (Browser)

```bash
# Run tests on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run on specific browser with specific test
npx playwright test tests/3_login.spec.js --project=chromium --headed
```

#### Run Tests in Debug Mode

```bash
# Run with Playwright Inspector for debugging
npx playwright test --debug

# Debug specific test
npx playwright test tests/3_login.spec.js --debug
```

#### Run Tests with UI Mode

```bash
# Run with Playwright UI (interactive mode)
npx playwright test --ui
```

### Viewing Reports

#### Playwright HTML Report

After test execution, view the HTML report:

```bash
npx playwright show-report
```

The report includes:
- Test results summary
- Failed test screenshots
- Video recordings of failed tests
- Test execution timeline

#### Allure Report

Generate and view Allure report:

```bash
# Generate Allure report (first time setup)
npm install -g allure-commandline

# Generate report from results
allure generate ./allure-results --clean -o ./allure-report

# Open Allure report in browser
allure open ./allure-report
```

### Test Data Management

#### Using JSON Test Data

The project includes two JSON files for test data:

**testdata.json** - Single user data:
```javascript
const testdata = require('../testdata.json');
// Access data: testdata.username, testdata.password
```

**testdata_login.json** - Multiple users:
```javascript
const testdata = JSON.parse(JSON.stringify(require("../testdata_login.json")));
// Loop through: for (const dataSet of testdata) { ... }
```

### Page Object Model Usage

```javascript
const LoginPage = require('../pages/loginpage.js');
const HomePage = require('../pages/homepage.js');

// In your test
const loginPage = new LoginPage(page);
await loginPage.loginToApplication();

const homePage = new HomePage(page);
await homePage.VerifyManageOption();
```

## 🧪 Testing

### Test Categories

#### 1. **Basic Tests** (`1_sample.spec.js`)
- Simple assertions
- Test structure demonstration
- Skip and focus tests

#### 2. **Authentication Tests** (`3_login.spec.js`, `loginapplication.spec.js`)
- Valid login scenarios
- Logout functionality
- POM-based login tests

#### 3. **Form Interaction Tests**
- **Dropdown handling** (`7_dropdown.spec.js`)
- **File uploads** (`9_fileupload.spec.js`)
- **Keyboard events** (`10_keyboardevents.spec.js`)

#### 4. **Advanced Scenarios**
- **Alert handling** (`12_handlealert.spec.js`)
- **iFrame handling** (`13_handleIframes.spec.js`)
- **Multi-window handling** (`14_handle_windows.spec.js`)
- **Auto-suggestions** (`11_handleautosuggestions.spec.js`)

#### 5. **Data-Driven Tests** (`16_using_JSONdata_in_code.spec.js`)
- JSON-based test data
- Multiple user scenarios
- Dynamic test generation

### Running Tests in Different Modes

```bash
# Run in parallel (default)
npx playwright test

# Run sequentially
npx playwright test --workers=1

# Run with maximum workers
npx playwright test --workers=4

# Run with retries
npx playwright test --retries=2

# Run specific browser
npx playwright test --project=chromium
```

### Test Configuration

Key settings in `playwright.config.js`:

```javascript
{
  testDir: './tests',                    // Test directory
  timeout: 30000,                        // 30 seconds per test
  expect: { timeout: 6000 },             // 6 seconds for assertions
  fullyParallel: true,                   // Parallel execution
  retries: 0,                            // No retries (except CI)
  workers: undefined,                    // Auto-detect workers
  reporter: [['html'], ['allure-playwright']], // Dual reporters
  use: {
    trace: 'on-first-retry',             // Trace on retry
    screenshot: 'only-on-failure',       // Screenshot on failure
    video: 'retain-on-failure',          // Video on failure
  }
}
```

## 📊 Reporting

### Available Reporters

1. **HTML Reporter** (Default)
   - Interactive HTML report
   - Screenshots and videos embedded
   - Execution timeline
   - Access: `npx playwright show-report`

2. **Allure Reporter**
   - Detailed test execution reports
   - Historical trends
   - Test categories and features
   - Access: `allure open ./allure-report`

### Report Artifacts

- **Screenshots**: Captured on test failure
- **Videos**: Recorded for failed tests
- **Traces**: Detailed execution traces on retry
- **Logs**: Console output and network logs

## 🤝 Contributing

### How to Contribute

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Add tests** for new functionality
5. **Ensure all tests pass**
   ```bash
   npx playwright test
   ```
6. **Commit your changes**
   ```bash
   git commit -m "Add: description of your changes"
   ```
7. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```
8. **Create a Pull Request**

### Coding Standards

- Follow existing code style and patterns
- Use meaningful variable and function names
- Add comments for complex logic
- Follow Page Object Model pattern for new pages
- Keep tests atomic and independent
- Use appropriate waits (avoid `waitForTimeout` in production)

### Adding New Tests

1. Create a new `.spec.js` file in the `tests/` directory
2. Follow the naming convention: `{number}_{description}.spec.js`
3. Import required modules: `const { test, expect } = require('@playwright/test');`
4. Write clear test descriptions
5. Add appropriate assertions
6. Test your changes locally before committing

### Adding New Page Objects

1. Create a new `.js` file in the `pages/` directory
2. Define a class with constructor accepting `page` parameter
3. Define locators as class properties
4. Create methods for page interactions
5. Export the class using `module.exports`

## 📄 License

This project is licensed under the **ISC License**.

### ISC License

```
Copyright (c) 2025 Rohan Panchal

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

## 📚 Additional Resources

### Playwright Documentation
- [Official Playwright Docs](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

### Learning Resources
- [Playwright Test Runner](https://playwright.dev/docs/test-runner)
- [Page Object Model](https://playwright.dev/docs/pom)
- [Test Fixtures](https://playwright.dev/docs/test-fixtures)
- [Debugging Tests](https://playwright.dev/docs/debug)

### Community
- [Playwright GitHub](https://github.com/microsoft/playwright)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/playwright)
- [Playwright Slack](https://aka.ms/playwright-slack)

## 🐛 Troubleshooting

### Common Issues

#### Tests failing with timeout errors
```bash
# Increase timeout in playwright.config.js
timeout: 60000  // 60 seconds
```

#### Browsers not installed
```bash
npx playwright install
```

#### Port already in use
```bash
# Kill the process using the port (Windows)
netstat -ano | findstr :PORT_NUMBER
taskkill /PID PID_NUMBER /F
```

#### Headed mode not working
```bash
# Make sure you're using the --headed flag
npx playwright test --headed
```

## 📞 Contact & Support

- **Author**: Rohan Panchal
- **Repository**: [PlaywrightJS_Practice](https://github.com/rohanpanchal0507/PlaywrightJS_Practice)
- **Issues**: Report issues on GitHub

---

## 🎉 Quick Start Summary

```bash
# 1. Clone the repository
git clone https://github.com/rohanpanchal0507/PlaywrightJS_Practice.git
cd PlaywrightJS_Practice

# 2. Install dependencies
npm install

# 3. Install browsers
npx playwright install

# 4. Run tests
npx playwright test --headed

# 5. View report
npx playwright show-report
```

---

**Happy Testing! 🚀**
