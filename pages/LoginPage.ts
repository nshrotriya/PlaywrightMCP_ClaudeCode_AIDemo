import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import data from '../test-data/login.data.json';

export type Credentials = { username: string; password: string };

export class LoginPage extends BasePage {
  protected readonly path = data.paths.login;
  protected readonly titleText = data.titles.login;

  readonly username: Locator;
  readonly password: Locator;
  readonly adminRadio: Locator;
  readonly userRadio: Locator;
  readonly roleDropdown: Locator;
  readonly roleOptions: Locator;
  readonly terms: Locator;
  readonly signInButton: Locator;
  readonly errorAlert: Locator;
  readonly credentialsHint: Locator;
  readonly userRoleModalText: Locator;
  readonly modalOkayButton: Locator;
  readonly modalCancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.getByRole('textbox', { name: 'Username:' });
    this.password = page.getByRole('textbox', { name: 'Password:' });
    this.adminRadio = page.getByRole('radio', { name: 'Admin' });
    this.userRadio = page.getByRole('radio', { name: 'User' });
    this.roleDropdown = page.getByRole('combobox');
    this.roleOptions = this.roleDropdown.getByRole('option');
    this.terms = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.errorAlert = page.locator('.alert-danger');
    // The HTML breaks the line (newline + tabs) between "and" and "Password", so match any whitespace.
    this.credentialsHint = page.getByText(/username is\s+\S+\s+and\s+Password is\s+\S+/);
    this.userRoleModalText = page.getByText(data.messages.userRoleModal);
    this.modalOkayButton = page.getByRole('button', { name: 'Okay' });
    this.modalCancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  /** Parses "(username is X and Password is Y)" from the page. Navigates to the login page first if needed. */
  async readHintCredentials(): Promise<Credentials> {
    if (!this.page.url().includes(this.path)) await this.goto();
    await expect(this.credentialsHint).toBeVisible();
    const text = await this.credentialsHint.innerText();
    const match = text.match(/username is\s+(\S+)\s+and\s+Password is\s+(\S+?)\)/);
    if (!match) throw new Error(`Could not parse credentials from hint text: "${text}"`);
    return { username: match[1], password: match[2] };
  }

  async fillCredentials(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
  }

  async signIn(): Promise<void> {
    await this.signInButton.click();
  }

  /** Fills credentials, optionally accepts the terms, and clicks Sign In. */
  async login({ username, password }: Credentials, { acceptTerms = true } = {}): Promise<void> {
    await this.fillCredentials(username, password);
    if (acceptTerms) await this.terms.check();
    await this.signIn();
  }

  /** Selects the User radio, which opens the confirmation modal. */
  async chooseUserType(): Promise<void> {
    await this.userRadio.click();
    await expect(this.userRoleModalText).toBeVisible();
  }

  async confirmUserTypeModal(): Promise<void> {
    await this.modalOkayButton.click();
    await expect(this.userRoleModalText).toBeHidden();
  }

  async cancelUserTypeModal(): Promise<void> {
    await this.modalCancelButton.click();
    await expect(this.userRoleModalText).toBeHidden();
  }

  async selectRole(label: string): Promise<void> {
    await this.roleDropdown.selectOption({ label });
  }

  async expectError(message: string): Promise<void> {
    await expect(this.errorAlert).toBeVisible();
    await expect(this.errorAlert).toHaveText(message);
  }
}
