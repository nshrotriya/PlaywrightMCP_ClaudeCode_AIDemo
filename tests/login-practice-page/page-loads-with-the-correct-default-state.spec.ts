// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, expect, data } from '../../fixtures/test';

test.describe('Login Practice Page', () => {
  test('Page loads with the correct default state', async ({ loginPage }) => {
    // 1. Open the login page.
    await loginPage.goto();

    // 2. Verify the title contains the login page title.
    await loginPage.expectTitle();

    // 3. Verify Username and Password are empty and Password is masked.
    await expect(loginPage.username).toHaveValue('');
    await expect(loginPage.password).toHaveValue('');
    await expect(loginPage.password).toHaveAttribute('type', 'password');

    // 4. Verify Admin is checked and User is not.
    await expect(loginPage.adminRadio).toBeChecked();
    await expect(loginPage.userRadio).not.toBeChecked();

    // 5. Verify the dropdown shows the default role and offers exactly the expected options.
    await expect(loginPage.roleDropdown).toHaveValue(data.roles.default.value);
    await expect(loginPage.roleOptions).toHaveText(data.roles.options);

    // 6. Verify the terms checkbox is unchecked and Sign In is visible.
    await expect(loginPage.terms).not.toBeChecked();
    await expect(loginPage.signInButton).toBeVisible();
  });
});
