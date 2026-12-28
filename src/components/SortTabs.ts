import type { Locator, Page } from '@playwright/test';

/** Sorting tabs above the list of titles. */
export class SortTabs {
  readonly activeTab: Locator;
  private readonly tabs: Locator;

  constructor(page: Page) {
    this.tabs = page.locator('.b-content__main_filters');
    this.activeTab = this.tabs.locator('.active');
  }

  async select(name: string): Promise<void> {
    await this.tabs.getByRole('link', { name, exact: true }).click();
  }
}
