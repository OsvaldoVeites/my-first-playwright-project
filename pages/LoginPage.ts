
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly usernameError: Locator;
  readonly passwordError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.submitButton = page.locator('#login-modal-overlay')
      .getByRole('button', { name: 'Login' });
    this.usernameError = page.getByText('Username is required');
    this.passwordError = page.getByText('Password is required');
  }

  async open() {
    await this.page.goto('https://lab.becomeqa.com');
  }

  async login(username: string, password: string) {
    await this.loginButton.click();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
 async submitEmptyLogin() {
  await this.loginButton.click();
  await this.submitButton.click();
 }
 async expectEmptyFieldErrors() {
  await this.usernameError.waitFor({ state: 'visible' });
  await this.passwordError.waitFor({ state: 'visible' });
 }
}
