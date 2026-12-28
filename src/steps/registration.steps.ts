import { expect } from '@playwright/test';
import { Given, Then, When } from '../fixtures';

Given('user opens registration page', async ({ registrationPage }) => {
  await registrationPage.open();
});

When('user fills in registration form with valid data', async ({ registrationPage, user }) => {
  await registrationPage.fill(user);
});

When('user enters email {string}', async ({ registrationPage }, email: string) => {
  await registrationPage.enterEmail(email);
});

When('user enters password {string}', async ({ registrationPage }, password: string) => {
  await registrationPage.passwordInput.fill(password);
});

When('user accepts service rules', async ({ registrationPage }) => {
  await registrationPage.acceptRules();
  await expect(registrationPage.rulesCheckbox).toBeChecked();
});

When('user submits registration form', async ({ registrationPage }) => {
  await registrationPage.submitButton.click();
});

Then('registration request contains the entered data', async ({ registrationApi, user }) => {
  await expect
    .poll(() => registrationApi.requests)
    .toEqual([{ step: '1', email: user.email, password: user.password, rules: '1' }]);
});

Then('registration request is not sent', async ({ page, registrationApi }) => {
  // Nothing appears on the page to wait for, so give a wrongly sent request time to show up.
  await page.waitForTimeout(500);
  expect(registrationApi.requests).toHaveLength(0);
});

Then('email error is {string}', async ({ registrationPage }, message: string) => {
  await expect(registrationPage.emailError).toHaveText(message);
});

Then('password rule {string} is not met', async ({ registrationPage }, rule: string) => {
  await expect(registrationPage.metPasswordRules).toHaveCount(3);
  await expect(registrationPage.passwordRule(rule)).not.toContainClass('is-valid');
});
