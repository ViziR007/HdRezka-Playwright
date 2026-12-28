import type { Locator, Page } from '@playwright/test';
import { SortTabs } from '../components/SortTabs';

/** Any page with a list of titles: a section or a genre inside it. */
export class CataloguePage {
  readonly heading: Locator;
  readonly cards: Locator;
  readonly cardTypes: Locator;
  readonly cardLinks: Locator;
  readonly sortTabs: SortTabs;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { level: 1 });
    this.cards = page.locator('.b-content__inline_item');
    this.cardTypes = this.cards.locator('.cat .entity');
    this.cardLinks = this.cards.locator('.b-content__inline_item-link a');
    this.sortTabs = new SortTabs(page);
  }

  async getTitleNames(): Promise<string[]> {
    await this.cards.first().waitFor();
    return this.cardLinks.allInnerTexts();
  }

  async getTitleUrls(count: number): Promise<string[]> {
    await this.cards.first().waitFor();
    const urls = await this.cardLinks.evaluateAll((links) =>
      links.map((link) => (link as HTMLAnchorElement).href),
    );
    return urls.slice(0, count);
  }
}
