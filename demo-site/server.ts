import { createServer } from 'node:http';
import { DEMO_SITE_PORT, DEMO_SITE_URL } from './config.ts';
import { genres, sections, titles, type GenreId, type SectionId, type Title } from './data.ts';
import { layout, registrationPage } from './templates.ts';

const sortTabs = {
  last: 'Последние поступления',
  popular: 'Популярные',
} as const;

const titlePath = (title: Title) => `/${title.section}/${title.genres[0]}/${title.id}.html`;

function cataloguePage(section: SectionId, genre: GenreId | undefined, filter: string | null) {
  const path = genre ? `/${section}/${genre}/` : `/${section}/`;
  const activeTab = filter === 'popular' ? 'popular' : 'last';
  const found = titles
    .filter((title) => title.section === section && (!genre || title.genres.includes(genre)))
    .sort((a, b) => (activeTab === 'popular' ? b.views - a.views : b.id - a.id));

  const tabs = Object.entries(sortTabs)
    .map(
      ([id, name]) =>
        `<li><a class="b-content__main_filters_link${id === activeTab ? ' active' : ''}" href="${path}?filter=${id}">${name}</a></li>`,
    )
    .join('');
  const cards = found
    .map(
      (title) => `
      <div class="b-content__inline_item">
        <span class="cat"><i class="entity">${sections[section].type}</i></span>
        <div class="b-content__inline_item-link">
          <a href="${titlePath(title)}">${title.name}</a>
          <div>${title.year}, ${genres[title.genres[0]].menu}</div>
        </div>
      </div>`,
    )
    .join('');
  const headingWords = [sections[section].heading, genre && genres[genre].heading];

  return layout(
    `<h1>Смотреть ${headingWords.filter(Boolean).join(' ')} в HD онлайн</h1>
     <ul class="b-content__main_filters">${tabs}</ul>
     <div class="cards">${cards}</div>`,
  );
}

function titlePage(title: Title) {
  const links = title.genres
    .map(
      (genre) =>
        `<a href="/${title.section}/${genre}/"><span itemprop="genre">${genres[genre].menu}</span></a>`,
    )
    .join(', ');
  return layout(
    `<h1>${title.name}</h1>
     <table class="b-post__info"><tr><td>Жанр:</td><td>${links}</td></tr></table>`,
  );
}

function findPage(url: URL): string | undefined {
  if (url.pathname === '/') return layout('<h1>Демокаталог</h1>');
  if (url.pathname === '/registration/') return registrationPage();

  const title = titles.find((item) => titlePath(item) === url.pathname);
  if (title) return titlePage(title);

  const [section, genre, ...rest] = url.pathname.split('/').filter(Boolean);
  const isKnown = section in sections && (!genre || genre in genres) && rest.length === 0;
  if (!isKnown) return undefined;
  return cataloguePage(
    section as SectionId,
    genre as GenreId | undefined,
    url.searchParams.get('filter'),
  );
}

createServer((request, response) => {
  const page = findPage(new URL(request.url ?? '/', DEMO_SITE_URL));
  response.writeHead(page ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(page ?? layout('<h1>Страница не найдена</h1>'));
}).listen(DEMO_SITE_PORT, 'localhost', () => {
  console.log(`Demo site: ${DEMO_SITE_URL}`);
});
