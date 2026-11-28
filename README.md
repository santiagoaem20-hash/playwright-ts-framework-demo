# Playwright + TypeScript Test Automation Framework

[![Playwright Tests](https://github.com/santiagoaem20-hash/playwright-ts-framework-demo/actions/workflows/playwright.yml/badge.svg)](https://github.com/santiagoaem20-hash/playwright-ts-framework-demo/actions/workflows/playwright.yml)

End-to-end test automation framework built with **Playwright** and **TypeScript**, using the **Page Object Model** and running in a **GitHub Actions** CI pipeline.

The tests run against [SauceDemo](https://www.saucedemo.com), a public demo e-commerce site.

## Highlights

- Page Object Model with typed page classes
- Custom fixtures to keep tests short and readable
- Cross-browser runs (Chromium and Firefox)
- Parallel execution, retries on CI, traces/screenshots/videos on failure
- `@smoke` tag to run a fast subset
- HTML report published as a CI artifact

## Project structure

```
.
├── .github/workflows/playwright.yml   # CI pipeline
├── data/                              # Test data
├── fixtures/                          # Custom Playwright fixtures
├── pages/                             # Page Objects
├── tests/                             # Test specs (login, inventory, checkout)
└── playwright.config.ts
```

## Getting started

```bash
npm install
npx playwright install
npm test               # all tests
npm run test:smoke     # only @smoke tests
npm run report         # open the HTML report
```

## CI pipeline

On every push and pull request to `main`, GitHub Actions installs dependencies and browsers, runs the full suite, and uploads the HTML report as an artifact (Actions run > Artifacts > `playwright-report`).

## Author

Santiago Espinal, QA Automation Engineer.
