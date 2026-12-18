// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, expect, data } from '../../fixtures/test';

test.describe('Login Practice Page', () => {
  test('Valid username with a wrong password is rejected, and the alert hides itself', async ({ loginPage, credentials }) => {
    await loginPage.goto();

    // 1. Fill the valid username and a wrong password, then click Sign In.
    await loginPage.fillCredentials(credentials.username, data.wrongPassword);
    await loginPage.signIn();

    // 2. Verify the incorrect-credentials alert.
    await loginPage.expectError(data.messages.incorrectCredentials);

    // 3. Verify both fields still hold the typed values.
    await expect(loginPage.username).toHaveValue(credentials.username);
    await expect(loginPage.password).toHaveValue(data.wrongPassword);

    // 4. Verify the alert hides itself.
    await expect(loginPage.errorAlert).toBeHidden({ timeout: data.timeouts.alertAutoHideMs });
  });
});
