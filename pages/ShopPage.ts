import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import data from '../test-data/login.data.json';

export class ShopPage extends BasePage {
  protected readonly path = data.paths.shop;
  protected readonly titleText = data.titles.shop;

  readonly productCards: Locator;
  readonly checkoutItem: Locator;

  constructor(page: Page) {
    super(page);
    this.productCards = page.locator('app-card');
    // The Checkout anchor has no href, so it has no "link" role: locate it via its list item.
    this.checkoutItem = page.getByRole('listitem').filter({ hasText: 'Checkout' });
  }

  /** URL, title and the expected number of product cards. */
  async expectLoaded(): Promise<void> {
    await super.expectLoaded();
    await expect(this.productCards).toHaveCount(data.shop.productCount);
  }
}
