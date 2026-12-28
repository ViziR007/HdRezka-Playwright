import type { Page } from '@playwright/test';
import { urls } from '../config/urls';

/** Answers registration requests instead of the server and remembers what was sent. */
export class RegistrationApi {
  readonly requests: Record<string, string>[] = [];

  async intercept(page: Page): Promise<void> {
    await page.route(`**${urls.registrationApi}`, async (route) => {
      const body = new URLSearchParams(route.request().postData() ?? '');
      this.requests.push(Object.fromEntries(body));
      await route.fulfill({ json: { success: true } });
    });
  }
}
