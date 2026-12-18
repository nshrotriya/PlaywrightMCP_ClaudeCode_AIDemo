// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, expect } from '../../fixtures/test';

test.describe('Login Practice Page', () => {
  // Records current behavior: login succeeds without accepting the terms.
  // This is likely a product defect; if the site starts enforcing the box, this test fails by design.
  test('Terms checkbox is not enforced', async ({ loginPage, shopPage, credentials }) => {
    await loginPage.goto();

    // 1. Verify the terms checkbox starts unchecked.
    await expect(loginPage.terms).not.toBeChecked();

    // 2. Fill valid credentials and click Sign In, leaving terms unchecked.
    await loginPage.login(credentials, { acceptTerms: false });

    // 3. Verify the login succeeds and you land on the shop page.
    await shopPage.expectLoaded();
  });
});
