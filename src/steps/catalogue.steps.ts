import { expect } from '@playwright/test';
import { urls } from '../config/urls';
import { Given, Then, When } from '../fixtures';

Given('user opens home page', async ({ page }) => {
  await page.goto(urls.home);
});

When('user opens section {string}', async ({ header }, section: string) => {
  await header.openSection(section);
});

When(
  'user selects genre {string} in section {string}',
  async ({ header }, genre: string, section: string) => {
    await header.selectGenre(section, genre);
  },
);

Then('page heading is {string}', async ({ cataloguePage }, heading: string) => {
  await expect(cataloguePage.heading).toHaveText(heading);
});

Then('page path is {string}', async ({ page }, path: string) => {
  await expect(page).toHaveURL((url) => url.pathname === path);
});

Then('every listed title has type {string}', async ({ cataloguePage }, type: string) => {
  await expect(cataloguePage.cards).not.toHaveCount(0);
  const count = await cataloguePage.cards.count();
  await expect(cataloguePage.cardTypes).toHaveText(Array<string>(count).fill(type));
});

// A card shows only the main genre, so the full list of genres is checked on the title's page.
Then(
  'first {int} listed titles have genre {string} on their pages',
  async ({ cataloguePage, titlePage }, count: number, genre: string) => {
    const urls = await cataloguePage.getTitleUrls(count);
    expect(urls).toHaveLength(count);
    for (const url of urls) {
      await titlePage.open(url);
      await expect(titlePage.genres.getByText(genre, { exact: true }), url).toBeVisible();
    }
  },
);
