// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, expect, data } from '../../fixtures/test';

test.describe('Login Practice Page', () => {
  test('Successful login as User with Teacher role', async ({ loginPage, shopPage, credentials }) => {
    await loginPage.goto();

    // 1. Fill valid credentials.
    await loginPage.fillCredentials(credentials.username, credentials.password);

    // 2. Select User and verify the confirmation modal text.
    await loginPage.chooseUserType();

    // 3. Click Okay and verify the modal closes and User stays checked.
    await loginPage.confirmUserTypeModal();
    await expect(loginPage.userRadio).toBeChecked();

    // 4. Pick Teacher in the dropdown and tick the terms checkbox.
    await loginPage.selectRole(data.roles.teacher.label);
    await expect(loginPage.roleDropdown).toHaveValue(data.roles.teacher.value);
    await loginPage.terms.check();

    // 5. Click Sign In and verify you land on the shop page.
    await loginPage.signIn();
    await shopPage.expectLoaded();
  });
});
