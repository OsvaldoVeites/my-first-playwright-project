PLAYWRIGHT AUTOMATION TESTING PROJECT
====================================

ABOUT THE PROJECT
-----------------

This project contains an automated testing suite developed with Playwright and TypeScript, using QA Test Automation Laboratory as the testing environment.

The main objective is to practice UI automation, validate application behavior, and apply QA automation best practices.

TECHNOLOGIES
------------

- Playwright
- TypeScript
- Node.js
- Git
- GitHub
- Page Object Model (POM)

PROJECT STRUCTURE
-----------------

my_first_playwright_test/
|
|-- pages/
|   |-- LoginPage.ts
|
|-- tests/
|   |-- login.spec.ts
|   |-- check-page.spec.ts
|
|-- data.ts
|-- playwright.config.ts
|-- package.json
|-- README.md

AUTOMATED TEST CASES
--------------------

The current test suite contains 10 automated test executions, all passing in Chromium.

1. Login with valid credentials - Positive
2. Login with invalid credentials - Negative
3. Login with nonexistent user - Negative
4. Login with empty credentials - Negative
5. Open and close Login form - UI
6. Navigate to Home page - Navigation
7. Verify main Home page elements - UI
8. Invalid username scenario - Data-driven
9. Invalid password scenario - Data-driven
10. Invalid username and password scenario - Data-driven

TESTING APPROACH
----------------

- Page Object Model (POM): Separates page elements and actions from test logic.
- Data-Driven Testing: Uses external test data to execute multiple login scenarios.
- Positive and Negative Testing: Validates successful and unsuccessful login attempts.
- UI Validation: Checks visibility and behavior of interface elements.
- Assertions: Uses Playwright expect() to verify application behavior.

INSTALLATION
------------

Clone the repository:

git clone https://github.com/OsvaldoVeites/my-first-playwright-project.git

Navigate to the project folder:

cd my_first_playwright_test

Install dependencies:

npm install

Install Playwright browsers:

npx playwright install

RUNNING TESTS
-------------

Run all tests in Chromium:

npx playwright test --project=chromium

Run a specific test file:

npx playwright test tests/login.spec.ts --project=chromium

Open the HTML report:

npx playwright show-report

PROJECT STATUS
--------------

Current progress:

- 10 automated test executions passing.
- Login functionality covered.
- Home page navigation and UI validation covered.
- Page Object Model implemented.
- Data-driven testing implemented.

NEXT STEPS
----------

- Expand form validation test coverage.
- Add more UI automation scenarios.
- Improve test organization and maintainability.

AUTHOR
------

Osvaldo Veites
QA Engineer | Test Automation

GitHub:
https://github.com/OsvaldoVeites

Project repository:
https://github.com/OsvaldoVeites/my-first-playwright-project
