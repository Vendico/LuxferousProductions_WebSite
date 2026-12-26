import { slugOf, titles, type Title } from './titles';

export interface Shelf {
  name: string;
  titles: Title[];
}

/** The titles on a page. Each has its own address, such as /films/creeps. */
export interface Room {
  /** What comes before the title in its address. */
  base: string;
  shelves: Shelf[];
}

interface Page {
  title: string;
  /** The Awards page has none. */
  room?: Room;
}

const SITE = 'Luxferous Productions';
export const NOT_FOUND = `Page not found - ${SITE}`;

const films: Shelf = { name: 'Films', titles: titles.filter(t => !t.series) };
const webSeries: Shelf = {
  name: 'Web series',
  titles: titles.filter(t => t.series),
};

const home: Page = {
  title: `${SITE}: films and web series`,
  room: { base: '/titles', shelves: [films, webSeries] },
};

/** The build makes a file for each of these, and for each title in a room. */
const pages: Record<string, Page | undefined> = {
  '/': home,
  '/films': {
    title: `Films - ${SITE}`,
    room: { base: '/films', shelves: [films] },
  },
  '/web-series': {
    title: `Web series - ${SITE}`,
    room: { base: '/web-series', shelves: [webSeries] },
  },
  '/awards': { title: `Awards - ${SITE}` },
  '/titles': home,
  // Older addresses that people may still have
  '/filmography': home,
  '/filmogrophy': home,
};

export const addressIn = (room: Room, title: Title) =>
  `${room.base}/${slugOf(title)}`;

/** The address of a title among its own kind. */
export const addressOf = (title: Title) =>
  `${title.series ? '/web-series' : '/films'}/${slugOf(title)}`;

export interface Place {
  title: string;
  room?: Room;
  /** The title that the address names, if it names one. */
  showing?: Title;
}

const places = new Map<string, Place>();
for (const [path, page] of Object.entries(pages)) {
  if (page) places.set(path, page);
}
for (const room of [...places.values()].map(p => p.room)) {
  if (!room) continue;
  for (const showing of room.shelves.flatMap(s => s.titles)) {
    places.set(addressIn(room, showing), {
      title: `${showing.name} - ${SITE}`,
      room,
      showing,
    });
  }
}

/** Every address on the site, and what it shows. */
export { places };
