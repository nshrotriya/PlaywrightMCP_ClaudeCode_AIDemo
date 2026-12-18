# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Playwright + TypeScript end-to-end test suite for https://rahulshettyacademy.com/loginpagePractise/, built with Playwright's AI test agents (planner → generator → healer) and structured as a Page Object Model. There is no application code; there is nothing to build.

## Commands

```bash
npm test                         # all tests (seed + tests/**), list + HTML reporters
npm run test:headed              # same, with a visible browser
npm run report                   # serve playwright-report/ (http://localhost:9323)
npm run typecheck                # tsc --noEmit (strict)

npx playwright test tests/login-practice-page/empty-credentials-are-rejected.spec.ts   # one file
npx playwright test -g "Username is case-sensitive"                                    # by title
```

On Windows, pass file filters with forward slashes: the path argument is a regex, so a backslash path silently matches nothing.

## Browser: Microsoft Edge, not bundled Chromium

The only project is `msedge` (`channel: 'msedge'` in `playwright.config.ts`). Windows Smart App Control on the dev machine blocks Playwright's downloaded Chromium (`spawn UNKNOWN` / "An Application Control policy has blocked this file"), so tests run on the installed, signed Edge. Don't switch back to the bundled Chromium. 

CI: `.github/workflows/playwright.yml` runs the type check and the suite on Ubuntu on every push and PR to `main`, after `npx playwright install --with-deps --force msedge` (`--force` because the runner image may already have Edge). It uploads `playwright-report/`, and on failure `test-results/`, as artifacts. Optional `APP_USERNAME`/`APP_PASSWORD` repo secrets; without them, tests use the on-page hint. `copilot-setup-steps.yml` only prepares the environment for GitHub's Copilot coding agent; its job must stay named `copilot-setup-steps`.

## Architecture

- **`fixtures/test.ts` is the test entry point.** Specs import `test`, `expect` and `data` from here, never from `@playwright/test` directly. It provides the `loginPage`, `shopPage` and `credentials` fixtures.
- **`pages/`**: `BasePage` holds `goto()` (relative path, resolved against `baseURL`) and `expectUrl/expectTitle/expectLoaded` (regex matches, because the site appends a suffix to titles). Each subclass declares `path` and `titleText` from the data file. Locators live only in page objects, as `readonly` fields, and are role/text-based.
- **No literals in specs.** Expected values (paths, titles, error messages, invalid credentials, role options, product count, timeouts) live in `test-data/login.data.json`. Environment config lives in `config/env.ts`, which loads `.env` via dotenv; the defaults are in `.env.example`.
- **Credentials resolution** (`credentials` fixture): uses `APP_USERNAME` and `APP_PASSWORD` from `.env` if both are set. Otherwise it calls `LoginPage.readHintCredentials()`, which parses "(username is X and Password is Y)" from the page, because the site rotates its password. The vars are `APP_*` because Windows already defines `USERNAME`.
- **Reporting:** the HTML report goes to `playwright-report/`. On failure, a full-page screenshot and a trace (`retain-on-failure`) are attached.

## Site quirks the locators depend on

- The credentials hint has a newline and tabs between "and" and "Password": match it with `\s+`, not literal spaces.
- The shop page's Checkout `<a>` has no `href`, so it has no `link` role: locate it via `getByRole('listitem').filter({ hasText: 'Checkout' })`.
- Selecting the **User** radio opens a confirmation modal (Okay keeps User, Cancel reverts to Admin).
- The error alert (`.alert-danger`) hides itself after about 6 s.
- The terms checkbox is **not enforced**: `terms-checkbox-is-not-enforced.spec.ts` deliberately records this likely defect and will fail if the site starts enforcing it.

## AI agent workflow

The agent definitions are in `.github/agents/` (planner, generator, healer), and their MCP server (`npx playwright run-test-mcp-server`) is configured in `.vscode/mcp.json`. That file also configures GitHub's remote MCP server (`github`, OAuth sign-in through VS Code, no token stored). Conventions these agents rely on, which new tests should keep:
- Test plans are markdown files in `specs/` (currently `specs/login-practice-page.md`).
- **One test per file** in `tests/<plan-name>/<fs-friendly-scenario-name>.spec.ts`, inside a `describe` named after the plan, with the test title matching the scenario, a `// spec:` / `// seed:` header, and numbered step comments.
- `seed.spec.ts` (root) is the agents' starting point; it uses the fixtures, so generated tests build on the page objects.
- Healer rules: fix one failure at a time and re-run; use regexes for dynamic text; never wait for `networkidle`; mark a test `test.fixme()` with an explanatory comment only when you're confident the app, not the test, is wrong.
