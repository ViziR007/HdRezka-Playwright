export const sections = {
  films: { menu: 'Фильмы', heading: 'фильмы', type: 'Фильм' },
  series: { menu: 'Сериалы', heading: 'сериалы', type: 'Сериал' },
  cartoons: { menu: 'Мультфильмы', heading: 'мультфильмы', type: 'Мультфильм' },
} as const;

export const genres = {
  comedy: { menu: 'Комедии', heading: 'комедии' },
  drama: { menu: 'Драмы', heading: 'драмы' },
  fiction: { menu: 'Фантастика', heading: 'фантастика' },
} as const;

export type SectionId = keyof typeof sections;
export type GenreId = keyof typeof genres;

export interface Title {
  /** A higher id means the title was added later. */
  id: number;
  section: SectionId;
  name: string;
  year: number;
  /** The first genre is the main one: it is the only genre shown on the card. */
  genres: GenreId[];
  views: number;
}

export const titles: Title[] = [
  { id: 1, section: 'films', name: 'Кот и чемодан', year: 2019, genres: ['comedy'], views: 700 },
  { id: 2, section: 'films', name: 'Тихая пристань', year: 2020, genres: ['drama'], views: 650 },
  {
    id: 3,
    section: 'films',
    name: 'Сосед с Марса',
    year: 2021,
    genres: ['fiction', 'comedy'],
    views: 900,
  },
  {
    id: 4,
    section: 'films',
    name: 'Письмо без адреса',
    year: 2023,
    genres: ['drama', 'comedy'],
    views: 300,
  },
  { id: 5, section: 'films', name: 'Отпуск наоборот', year: 2025, genres: ['comedy'], views: 100 },
  { id: 6, section: 'films', name: 'Сигнал', year: 2026, genres: ['fiction'], views: 500 },

  {
    id: 11,
    section: 'series',
    name: 'Общежитие номер семь',
    year: 2018,
    genres: ['comedy'],
    views: 950,
  },
  { id: 12, section: 'series', name: 'Дом у реки', year: 2020, genres: ['drama'], views: 400 },
  {
    id: 13,
    section: 'series',
    name: 'Бюро находок',
    year: 2022,
    genres: ['drama', 'comedy'],
    views: 800,
  },
  { id: 14, section: 'series', name: 'Смена', year: 2024, genres: ['comedy'], views: 200 },
  { id: 15, section: 'series', name: 'Орбита', year: 2026, genres: ['fiction'], views: 600 },

  {
    id: 21,
    section: 'cartoons',
    name: 'Ёж и облако',
    year: 2017,
    genres: ['comedy'],
    views: 850,
  },
  {
    id: 22,
    section: 'cartoons',
    name: 'Робот Боря',
    year: 2021,
    genres: ['fiction', 'comedy'],
    views: 990,
  },
  { id: 23, section: 'cartoons', name: 'Пироги', year: 2024, genres: ['comedy'], views: 150 },
  {
    id: 24,
    section: 'cartoons',
    name: 'Последний лист',
    year: 2025,
    genres: ['drama'],
    views: 350,
  },
];
