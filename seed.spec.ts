import { test } from './fixtures/test';

test.describe('Test group', () => {
  test('seed', async ({ loginPage }) => {
    // Every generated test starts here: a fresh browser on the login page.
    await loginPage.goto();
    await loginPage.expectLoaded();
  });
});
