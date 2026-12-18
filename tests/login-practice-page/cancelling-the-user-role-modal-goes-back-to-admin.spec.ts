// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, expect } from '../../fixtures/test';

test.describe('Login Practice Page', () => {
  test('Cancelling the User-role modal goes back to Admin', async ({ loginPage }) => {
    await loginPage.goto();

    // 1. Select User and wait for the modal.
    await loginPage.chooseUserType();

    // 2. Click Cancel (the modal must close).
    await loginPage.cancelUserTypeModal();

    // 3. Verify Admin is checked and User is not.
    await expect(loginPage.adminRadio).toBeChecked();
    await expect(loginPage.userRadio).not.toBeChecked();
  });
});
