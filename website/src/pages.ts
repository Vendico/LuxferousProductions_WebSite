import { clips, music, vintage, type Gallery } from './galleries';
import { SITE_NAME as SITE } from './site';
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
  room?: Room;
  /** The Awards page has neither a room nor a gallery. */
  gallery?: Gallery;
}

export const NOT_FOUND = `Page not found - ${SITE}`;

const films: Shelf = { name: 'Films', titles: titles.filter(t => !t.kind) };
const webSeries: Shelf = {
  name: 'Web series',
  titles: titles.filter(t => t.kind === 'series'),
};
const shortFilms: Shelf = {
  name: 'Short films',
  titles: titles.filter(t => t.kind === 'short'),
};

const home: Page = {
  title: `${SITE}: films, short films and web series`,
  room: { base: '/titles', shelves: [films, webSeries, shortFilms] },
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
  '/short-films': {
    title: `Short films - ${SITE}`,
    room: { base: '/short-films', shelves: [shortFilms] },
  },
  '/clips': { title: `${clips.name} - ${SITE}`, gallery: clips },
  '/music': { title: `${music.name} - ${SITE}`, gallery: music },
  '/vintage': { title: `${vintage.name} - ${SITE}`, gallery: vintage },
  '/awards': { title: `Awards - ${SITE}` },
  '/titles': home,
  // Older addresses that people may still have
  '/filmography': home,
  '/filmogrophy': home,
};

export const addressIn = (room: Room, title: Title) =>
  `${room.base}/${slugOf(title)}`;

/** The address of a title among its own kind. */
export const addressOf = (title: Title) => {
  const page = { series: '/web-series', short: '/short-films', film: '/films' };
  return `${page[title.kind ?? 'film']}/${slugOf(title)}`;
};

export interface Place {
  title: string;
  room?: Room;
  gallery?: Gallery;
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

/** Says which page this is and what's on it, for screen readers. */
export function summaryOf(place: Place) {
  const { title, room, gallery } = place;
  if (gallery) {
    return `${gallery.name}, ${gallery.clips.length} videos. ${gallery.intro}`;
  }
  const name = place === home ? 'Home' : title.replace(` - ${SITE}`, '');
  const shown = room
    ? room.shelves.flatMap(s => s.titles)
    : titles.filter(t => t.award);
  return `${name}, ${shown.length} titles.`;
}

/** Every address on the site, and what it shows. */
export { places };
