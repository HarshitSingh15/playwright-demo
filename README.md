# Playwright Demo Framework

UI and API test automation built with Playwright and TypeScript.

## What is covered
- Locators: role, text, test id, filter, scoping, regex, partial attributes
- Actions: checkboxes, dropdowns, dialogs, new tabs, hover, iframes
- Assertions: web-first, soft, custom timeouts, network waits
- Page Object Model: login, inventory and cart pages
- Custom fixtures: page objects and logged-in setup
- API tests: GET, POST, PUT, PATCH, DELETE, auth, negative cases
- CI: GitHub Actions on Chromium, Firefox and WebKit

## Structure
- `pages/` page objects
- `fixtures/` custom fixtures
- `tests/` UI and API specs
- `playwright.config.ts` projects, timeouts, retries, baseURL

## Run
npm install
npx playwright install
npx playwright test
npx playwright test --project=api

## Notes
Tests run against public practice sites (saucedemo, the-internet.herokuapp.com, jsonplaceholder, httpbin).