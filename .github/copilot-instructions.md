# Copilot Instructions for playwright_mcp_demo

## Project Overview
- This project is a Playwright-based end-to-end (E2E) testing suite, with a focus on using Playwright MCP (Model Context Protocol) for browser automation and manual flow verification.
- Tests are written in TypeScript and reside in the `tests/` directory. Example tests can be found in `tests-examples/`.
- The main scenario is a login flow for https://practicetestautomation.com/practice-test-login/, with both positive and negative test cases.

## Key Files and Structure
- `playwright.config.ts`: Central Playwright configuration. Sets up multi-browser testing (Chromium, Firefox, WebKit), parallelism, and HTML reporting.
- `tests/`: Place all new test specs here. Main test: `login_scenario_demo.spec.ts` (see prompt in `playwright_mcp_login_prompt.txt`).
- `tests-examples/`: Contains example Playwright tests for reference.
- `playwright_mcp_login_prompt.txt`: Contains scenario requirements and workflow for the login test. **Always follow the manual verification step before automating.**
- `playwright-report/` and `test-results/`: Output folders for Playwright reports and artifacts.

## Developer Workflows
- **Run all tests:**
  ```cmd
  npx playwright test
  ```
- **Run the main login scenario demo:**
  ```cmd
  npx playwright test tests/login_scenario_demo.spec.ts
  ```
  Or use the VS Code task: `Run Playwright MCP Login Scenario Demo`.
- **View HTML report:**
  ```cmd
  npx playwright show-report
  ```
- **Debugging:**
  Use Playwright's `--debug` or `--headed` flags for interactive debugging.

## Project-Specific Conventions
- **Manual Flow Verification:** Before writing or updating tests for new flows, manually execute and confirm the scenario in the browser using Playwright MCP, as described in `playwright_mcp_login_prompt.txt`.
- **Test Structure:**
  - Use `test.describe` to group related scenarios.
  - Modularize repeated actions (e.g., login steps) into helper functions.
  - Comment code clearly, especially around manual verification logic.
- **No custom npm scripts:** All commands are run via `npx playwright ...`.
- **TypeScript:** All tests and configs use TypeScript. Use Playwright's type helpers for best practices.

## Integration Points
- **Playwright MCP:** Tests may require integration with a Playwright MCP server for manual/AI-driven browser control. Follow the workflow in the login prompt for such scenarios.
- **No backend/server code:** This repo is strictly for E2E browser automation.

## Examples
- See `tests-examples/demo-todo-app.spec.ts` for Playwright test patterns.
- See `playwright_mcp_login_prompt.txt` for the required login scenario workflow.

---

**If you are unsure about a workflow or convention, check the prompt file or existing test examples before proceeding.**
