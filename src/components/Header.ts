import type { Locator, Page } from '@playwright/test';

/** Top menu, the same on every catalogue page. */
export class Header {
  constructor(private readonly page: Page) {}

  async openSection(section: string): Promise<void> {
    await this.sectionLink(section).click();
  }

  async selectGenre(section: string, genre: string): Promise<void> {
    await this.sectionLink(section).hover();
    await this.menuItem(section).getByRole('link', { name: genre, exact: true }).click();
  }

  private sectionLink(section: string): Locator {
    return this.page
      .locator('.b-topnav__item-link')
      .and(this.page.getByRole('link', { name: section, exact: true }));
  }

  private menuItem(section: string): Locator {
    return this.page.locator('.b-topnav__item').filter({ has: this.sectionLink(section) });
  }
}
