import type { Locator, Page } from '@playwright/test';

export default class Login {
  readonly companyInput: Locator;
  readonly userInput: Locator;
  readonly passwordInput: Locator;
  readonly showPasswordButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.companyInput = page.locator('#company');
    this.userInput = page.locator('#user');
    this.passwordInput = page.locator('#password');
    this.showPasswordButton = page.getByLabel('Show or hide password');
    this.rememberMeCheckbox = page.locator('#remember');
    this.loginButton = page.locator('#btn-login');
  }

  async setCompany(company: string): Promise<void> {
    await this.companyInput.fill(company);
  }

  async setUser(user: string): Promise<void> {
    await this.userInput.fill(user);
  }

  async setPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  //This isn't checking the existing state of the checkbox, it just 
  // toggles it
  async setRememberMe(rememberMe: boolean): Promise<void> {
    await this.rememberMeCheckbox.setChecked(rememberMe);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async loginUser(company: string, user: string, password: string, rememberMe: boolean): Promise<void> {
    await this.setCompany(company);
    await this.setUser(user);
    await this.setPassword(password);
    await this.setRememberMe(rememberMe);
    await this.clickLogin();
  }
}