import type { Locator, Page } from '@playwright/test';
import { urls } from '../config/urls';
import type { User } from '../test-data/user';

export class RegistrationPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly rulesCheckbox: Locator;
  readonly submitButton: Locator;
  readonly emailError: Locator;
  readonly metPasswordRules: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByPlaceholder('Ваш Email');
    this.passwordInput = page.getByPlaceholder('Пароль');
    this.rulesCheckbox = page.locator('#agreeTerms');
    this.submitButton = page.getByRole('button', { name: 'Создать аккаунт' });
    this.emailError = page.locator('[data-field="email"] .field-error');
    this.metPasswordRules = page.locator('.pw-rules li.is-valid');
  }

  async open(): Promise<void> {
    await this.page.goto(urls.registration);
  }

  async fill(user: User): Promise<void> {
    await this.enterEmail(user.email);
    await this.passwordInput.fill(user.password);
  }

  /** The form validates the email when the field loses focus. */
  async enterEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.emailInput.blur();
  }

  /** Clicks the box, not the label: the label contains a link to the rules. */
  async acceptRules(): Promise<void> {
    await this.page.locator('.checkbox-box').click();
  }

  passwordRule(text: string): Locator {
    return this.page.locator('.pw-rules li').filter({ hasText: text });
  }
}
