// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, data } from '../../fixtures/test';

test.describe('Login Practice Page', () => {
  test('Wrong username and password are rejected', async ({ loginPage }) => {
    await loginPage.goto();

    // 1. Fill invalid credentials and click Sign In.
    const { username, password } = data.invalidCredentials;
    await loginPage.fillCredentials(username, password);
    await loginPage.signIn();

    // 2. Verify the incorrect-credentials alert.
    await loginPage.expectError(data.messages.incorrectCredentials);

    // 3. Verify the URL is still the login page.
    await loginPage.expectUrl();
  });
});
