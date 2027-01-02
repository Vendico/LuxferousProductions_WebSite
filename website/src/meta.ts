import { addressOf, NOT_FOUND, places, type Place } from './pages';
import { CARD, namedBy, SITE_NAME, SITE_URL } from './site';

const DESCRIPTION =
  'The films, short film collections and web series of Luxferous Productions, including King Toad, Penny Man, Bury the Hatchet and Devil’s Circus.';

/** The one address that search engines should list for a place. */
export function mainAddress(place: Place) {
  // The home page is also at /filmography, and a film also at /titles/…
  if (place.showing) return addressOf(place.showing);
  return [...places.keys()].find(path => places.get(path) === place)!;
}

/** The picture in a place's link preview. The build draws it. */
export const cardOf = (address: string) =>
  `/previews/${address.slice(1).replaceAll('/', '-') || 'home'}.jpg`;

/**
 * What a page tells search engines and link previews. The build writes it into
 * each page's file, and the app keeps it up to date as people move around.
 * A tag without a value doesn't belong on the page.
 */
export function metaOf(place?: Place) {
  const showing = place?.showing;
  const about = showing
    ? (showing.line ?? `${showing.details} from ${SITE_NAME}.`)
    : place?.gallery?.intro;
  const address = place && mainAddress(place);
  const url = address && SITE_URL + address;

  const title = place?.title ?? NOT_FOUND;
  const name = showing?.name ?? title;
  const summary = place
    ? (about ?? 'Films, shorts and web series.')
    : 'There’s nothing at this address.';
  const picture = address && SITE_URL + cardOf(address);
  const pictured =
    place &&
    (showing ? `Poster for ${showing.name}` : `Posters from ${SITE_NAME}`);

  const tags: Record<string, string | undefined> = {
    description: place ? (about ?? DESCRIPTION) : summary,
    robots: place
      ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      : 'noindex, follow',
    'og:type': 'website',
    'og:site_name': SITE_NAME,
    'og:title': name,
    'og:description': summary,
    'og:url': url,
    'og:image': picture,
    'og:image:width': picture && `${CARD.width}`,
    'og:image:height': picture && `${CARD.height}`,
    'og:image:alt': pictured,
    'twitter:card': 'summary_large_image',
    'twitter:title': name,
    'twitter:description': summary,
    'twitter:image': picture,
    'twitter:image:alt': pictured,
  };
  return { title, name, summary, url, picture, tags };
}

/** Makes the open page's title and tags match a place. */
export function showMeta(place?: Place) {
  const { title, url, tags } = metaOf(place);
  document.title = title;
  for (const [tag, content] of Object.entries(tags)) {
    set('meta', namedBy(tag), tag, 'content', content);
  }
  set('link', 'rel', 'canonical', 'href', url);
}

/** Adds or changes a tag in the head, or removes it if it has no value. */
function set(
  element: 'meta' | 'link',
  key: string,
  name: string,
  attribute: string,
  value?: string,
) {
  let tag = document.head.querySelector(`${element}[${key}="${name}"]`);
  if (!value) return tag?.remove();
  if (!tag) {
    tag = document.createElement(element);
    tag.setAttribute(key, name);
    document.head.append(tag);
  }
  tag.setAttribute(attribute, value);
}

export { places };
