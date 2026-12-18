import path from 'node:path';
import dotenv from 'dotenv';

// Load <project root>/.env once. Real environment variables (e.g. set by CI) take precedence.
dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

function optional(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export const env = {
  /** Site root; page objects navigate relative to it. */
  baseURL: optional('BASE_URL') ?? 'https://rahulshettyacademy.com',
  /**
   * Login credentials. Named APP_* because Windows already defines USERNAME.
   * When either is missing, tests fall back to the credentials hint printed on the login page.
   */
  appUsername: optional('APP_USERNAME'),
  appPassword: optional('APP_PASSWORD'),
};
