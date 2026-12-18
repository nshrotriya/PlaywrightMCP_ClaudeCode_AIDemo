import { test as base } from '@playwright/test';
import { env } from '../config/env';
import { LoginPage, type Credentials } from '../pages/LoginPage';
import { ShopPage } from '../pages/ShopPage';

type Fixtures = {
  loginPage: LoginPage;
  shopPage: ShopPage;
  /** From APP_USERNAME / APP_PASSWORD in .env, else parsed from the hint on the login page. */
  credentials: Credentials;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  shopPage: async ({ page }, use) => {
    await use(new ShopPage(page));
  },
  credentials: async ({ loginPage }, use) => {
    if (env.appUsername && env.appPassword) {
      await use({ username: env.appUsername, password: env.appPassword });
    } else {
      await use(await loginPage.readHintCredentials());
    }
  },
});

export { expect } from '@playwright/test';
export { default as data } from '../test-data/login.data.json';
