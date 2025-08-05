# Playwright MCP Demo

This project is an end-to-end (E2E) testing suite using [Playwright](https://playwright.dev/) with a focus on Model Context Protocol (MCP) for browser automation and manual flow verification.

## Features
- Automated login scenario tests for https://practicetestautomation.com/practice-test-login/
- Positive and negative login test cases
- Modular, reusable test helpers
- Multi-browser support (Chromium, Firefox, WebKit)
- HTML reporting

## Project Structure
- `tests/` — Main test specs (see `login_scenario_demo.spec.ts`)
- `tests-examples/` — Example Playwright tests
- `playwright.config.ts` — Playwright configuration
- `playwright_mcp_login_prompt.txt` — Manual verification workflow and scenario prompt
- `playwright-report/`, `test-results/` — Output folders for reports and artifacts

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Install Dependencies
```cmd
npm install
```

### Run All Tests
```cmd
npx playwright test
```

### Run Main Login Scenario Demo
```cmd
npx playwright test tests/login_scenario_demo.spec.ts
```
Or use the VS Code task: **Run Playwright MCP Login Scenario Demo**

### View HTML Report
```cmd
npx playwright show-report
```

### Debugging
Use Playwright's `--debug` or `--headed` flags for interactive debugging:
```cmd
npx playwright test tests/login_scenario_demo.spec.ts --headed
```

## Conventions
- **Manual Flow Verification:** Always manually verify new flows in the browser before automating (see `playwright_mcp_login_prompt.txt`).
- **Test Structure:** Use `test.describe` for grouping, modularize repeated actions, and comment code clearly.
- **No custom npm scripts:** Use `npx playwright ...` for all commands.
- **TypeScript:** All tests and configs use TypeScript.

## Integration
- **Playwright MCP:** Tests may require integration with a Playwright MCP server for manual/AI-driven browser control.
- **No backend/server code:** This repo is strictly for E2E browser automation.

## Example Test
See `tests/login_scenario_demo.spec.ts` for a full login scenario covering both positive and negative cases.

---

**If you are unsure about a workflow or convention, check the prompt file or existing test examples before proceeding.**
