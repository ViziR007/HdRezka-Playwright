import type { Locator, Page } from '@playwright/test';

/** Page of one film, series or cartoon. */
export class TitlePage {
  readonly genres: Locator;

  constructor(private readonly page: Page) {
    this.genres = page.locator('.b-post__info [itemprop="genre"]');
  }

  async open(url: string): Promise<void> {
    await this.page.goto(url);
  }
}
