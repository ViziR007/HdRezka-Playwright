import { createBdd, test as base } from 'playwright-bdd';
import { Header } from '../components/Header';
import { CataloguePage } from '../pages/CataloguePage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { TitlePage } from '../pages/TitlePage';
import { createUser, type User } from '../test-data/user';
import { RegistrationApi } from './RegistrationApi';

interface Fixtures {
  header: Header;
  cataloguePage: CataloguePage;
  titlePage: TitlePage;
  registrationApi: RegistrationApi;
  registrationPage: RegistrationPage;
  user: User;
  /** Data that one step saves for another step of the same scenario. */
  scenarioData: { titleNames: string[] };
}

export const test = base.extend<Fixtures>({
  header: async ({ page }, use) => use(new Header(page)),
  cataloguePage: async ({ page }, use) => use(new CataloguePage(page)),
  titlePage: async ({ page }, use) => use(new TitlePage(page)),
  registrationApi: async ({ page }, use) => {
    const api = new RegistrationApi();
    await api.intercept(page);
    await use(api);
  },
  // Depends on registrationApi so that no scenario can open the form without the interception.
  registrationPage: async ({ page, registrationApi: _ }, use) => use(new RegistrationPage(page)),
  user: async ({}, use) => use(createUser()),
  scenarioData: async ({}, use) => use({ titleNames: [] }),
});

export const { Given, When, Then } = createBdd(test);
