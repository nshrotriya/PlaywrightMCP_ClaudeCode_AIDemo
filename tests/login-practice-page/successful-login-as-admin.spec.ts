// spec: specs/login-practice-page.md
// seed: seed.spec.ts
import { test, expect, data } from '../../fixtures/test';

test.describe('Login Practice Page', () => {
  test('Successful login as Admin', async ({ loginPage, shopPage, credentials }) => {
    await loginPage.goto();

    // 1-2. Fill Username and Password with the valid credentials.
    await loginPage.fillCredentials(credentials.username, credentials.password);

    // 3. Keep Admin selected and tick the terms checkbox.
    await expect(loginPage.adminRadio).toBeChecked();
    await loginPage.terms.check();

    // 4. Click Sign In.
    await loginPage.signIn();

    // 5. Verify the shop page URL and title.
    // 6. Verify the product cards are shown and the cart is empty.
    await shopPage.expectLoaded();
    await expect(shopPage.checkoutItem).toContainText(data.shop.emptyCartText);
  });
});
