// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, data } from '../../fixtures/test';

test.describe('Login Practice Page', () => {
  test('Empty credentials are rejected', async ({ loginPage }) => {
    await loginPage.goto();

    // 1. Leave both fields empty and click Sign In.
    await loginPage.signIn();

    // 2. Verify the empty-credentials alert.
    await loginPage.expectError(data.messages.emptyCredentials);

    // 3. Verify the URL is still the login page.
    await loginPage.expectUrl();
  });
});
