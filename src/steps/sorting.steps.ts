import { expect } from '@playwright/test';
import { Given, Then, When } from '../fixtures';

Given('user remembers listed titles', async ({ cataloguePage, scenarioData }) => {
  scenarioData.titleNames = await cataloguePage.getTitleNames();
});

When('user sorts titles by {string}', async ({ cataloguePage }, tab: string) => {
  await cataloguePage.sortTabs.select(tab);
});

Then('sorting {string} is active', async ({ cataloguePage }, tab: string) => {
  await expect(cataloguePage.sortTabs.activeTab).toHaveText(tab);
});

Then('page url has filter {string}', async ({ page }, filter: string) => {
  await expect(page).toHaveURL((url) => url.searchParams.get('filter') === filter);
});

Then('listed titles differ from remembered ones', async ({ cataloguePage, scenarioData }) => {
  expect(await cataloguePage.getTitleNames()).not.toEqual(scenarioData.titleNames);
});
