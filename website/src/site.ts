// The build reads this file too, so it can't import pictures or other pages

/**
 * Link previews and search engines need full addresses. This is the only place
 * to change when the domain changes.
 */
export const SITE_URL = 'https://vendico.github.io';
export const SITE_NAME = 'Luxferous Productions';
export const YOUTUBE = 'https://www.youtube.com/@LuxferousProductions';

/** The size that Facebook and others show as a large picture. */
export const CARD = { width: 1200, height: 630 };

/** Open Graph tags are named by "property", and all others by "name". */
export const namedBy = (tag: string) =>
  tag.startsWith('og:') ? 'property' : 'name';
