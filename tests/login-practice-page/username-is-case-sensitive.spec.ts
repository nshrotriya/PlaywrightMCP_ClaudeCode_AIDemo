// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, data } from '../../fixtures/test';
import { differentCase } from '../../utils/text';

test.describe('Login Practice Page', () => {
  test('Username is case-sensitive', async ({ loginPage, credentials }) => {
    await loginPage.goto();

    // 1. Fill the valid username in a different letter case and the valid password.
    await loginPage.fillCredentials(differentCase(credentials.username), credentials.password);

    // 2. Click Sign In.
    await loginPage.signIn();

    // 3. Verify the incorrect-credentials alert and that the URL is still the login page.
    await loginPage.expectError(data.messages.incorrectCredentials);
    await loginPage.expectUrl();
  });
});
