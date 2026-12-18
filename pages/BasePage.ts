import { expect, type Page } from '@playwright/test';

/** Escapes a literal string for use inside a RegExp. */
export function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export abstract class BasePage {
  /** Path relative to baseURL, e.g. "/loginpagePractise/". */
  protected abstract readonly path: string;
  /** Stable part of the document title (the site may append a suffix). */
  protected abstract readonly titleText: string;

  constructor(readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  async expectUrl(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(escapeRegExp(this.path)));
  }

  async expectTitle(): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(escapeRegExp(this.titleText)));
  }

  /** URL and title both match this page. */
  async expectLoaded(): Promise<void> {
    await this.expectUrl();
    await this.expectTitle();
  }
}
