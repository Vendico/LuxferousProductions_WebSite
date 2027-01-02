import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';
import { runnerImport, type Plugin } from 'vite';
import type { Title } from './src/titles';

type Picture = Pick<Title, 'poster' | 'shape'>;

/** Link previews need full addresses. Change this when the domain changes. */
const SITE_URL = 'https://vendico.github.io';

/** The size that Facebook and others show as a large picture. */
const CARD = { width: 1200, height: 630 };
const CARD_MARGIN = 30;
const CARD_GAP = 24;
const CARD_POSTERS = 4;

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const replaceMeta = (
  html: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
) =>
  html.replace(
    new RegExp(
      `<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/>`,
      'i',
    ),
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`,
  );

/** Up to four titles, spread evenly over the list. */
const pick = (titles: Picture[]) => {
  const count = Math.min(CARD_POSTERS, titles.length);
  return Array.from(
    { length: count },
    (_, i) => titles[Math.floor((i * titles.length) / count)],
  );
};

/** The picture in a link preview: posters in a row, lit by the first one. */
async function drawCard(titles: Picture[]) {
  const shapes = titles.reduce((sum, { shape }) => sum + shape, 0);
  const gaps = CARD_GAP * (titles.length - 1);
  const height = Math.floor(
    Math.min(
      CARD.height - 2 * CARD_MARGIN,
      (CARD.width - 2 * CARD_MARGIN - gaps) / shapes,
    ),
  );
  const file = ({ poster }: Picture) => `.${poster}`;

  let left = Math.round((CARD.width - gaps - height * shapes) / 2);
  const posters = [];
  for (const title of titles) {
    const width = Math.round(height * title.shape);
    posters.push({
      input: await sharp(file(title)).resize(width, height).toBuffer(),
      left,
      top: Math.round((CARD.height - height) / 2),
    });
    left += width + CARD_GAP;
  }
  return sharp(file(titles[0]))
    .resize(CARD.width, CARD.height)
    .blur(45)
    .modulate({ brightness: 0.5, saturation: 1.3 })
    .composite(posters)
    .jpeg({ quality: 85 })
    .toBuffer();
}

/**
 * GitHub Pages only serves files that exist, so every address the app handles
 * needs its own copy of index.html. 404.html is served for all other addresses.
 * Search engines and link previews read these files without running the app.
 */
export function pageFiles(): Plugin {
  let outDir: string;
  return {
    name: 'page-files',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const { module } =
        await runnerImport<typeof import('./src/pages')>('./src/pages.ts');
      const { places, addressOf } = module;
      const index = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const sitemapAddresses = new Set<string>();
      const write = (file: string, content: string | Buffer) => {
        const path = resolve(outDir, file);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, content);
      };

      const home = places.get('/')!.room!.shelves.flatMap(s => s.titles);
      /** The page for each place, by its main address. */
      const pages = new Map<string, string>();
      for (const [path, place] of places) {
        const { title, room, gallery, showing } = place;
        // The home page is also at /filmography, and a film also at /titles/…
        const address = showing
          ? addressOf(showing)
          : [...places.keys()].find(p => places.get(p) === place)!;

        let html = pages.get(address);
        if (!html) {
          const card = `/previews/${address.slice(1).replaceAll('/', '-') || 'home'}.jpg`;
          const onPage = room
            ? room.shelves.flatMap(s => s.titles)
            : (gallery?.clips.map(c => ({
                poster: c.still,
                shape: gallery.upright ? 9 / 16 : 16 / 9,
              })) ??
              home.filter(t => t.award));
          write(
            card.slice(1),
            await drawCard(showing ? [showing] : pick(onPage)),
          );

          const about = showing
            ? (showing.line ?? `${showing.details} from Luxferous Productions.`)
            : gallery?.intro;
          const tags = {
            'og:type': 'website',
            'og:site_name': 'Luxferous Productions',
            'og:title': showing?.name ?? title,
            'og:description': about ?? 'Films, shorts and web series.',
            'og:url': SITE_URL + (address === '/' ? '/' : address),
            'og:image': SITE_URL + card,
            'og:image:width': `${CARD.width}`,
            'og:image:height': `${CARD.height}`,
            'og:image:alt': showing
              ? `Poster for ${showing.name}`
              : 'Posters from Luxferous Productions',
          };
          html = index
            .replace(
              /<title>.*<\\/title>/,
              () => `<title>${escapeHtml(title)}</title>`,
            )
            .replace(
              /<link rel="canonical" href="[^"]*" \\/>/,
              `<link rel="canonical" href="${SITE_URL}${address === '/' ? '/' : address}" />`,
            )
            .replace(
              '</head>',
              () =>
                `  <script type="application/ld+json">${JSON.stringify({
                  '@context': 'https://schema.org',
                  '@type': showing ? 'Movie' : 'WebPage',
                  name: showing?.name ?? title,
                  description: about ?? 'Films, shorts and web series.',
                  url: SITE_URL + (address === '/' ? '/' : address),
                  ...(showing ? { image: SITE_URL + card } : {}),
                })}</script>\n  </head>`,
            );
          for (const [name, value] of Object.entries(tags)) {
            html = replaceMeta(html, 'property', name, value);
          }
          html = replaceMeta(
            html,
            'name',
            'twitter:title',
            showing?.name ?? title,
          );
          html = replaceMeta(
            html,
            'name',
            'twitter:description',
            about ?? 'Films, shorts and web series.',
          );
          html = replaceMeta(html, 'name', 'twitter:image', SITE_URL + card);
          html = replaceMeta(
            html,
            'name',
            'twitter:image:alt',
            showing ? `Poster for ${showing.name}` : 'Posters from Luxferous Productions',
          );
          if (about) {
            html = html.replace(
              /(name="description"\\s+content=)"[^"]*"/,
              (_, start) => `${start}"${escapeHtml(about)}"`,
            );
          }
          pages.set(address, html);
          sitemapAddresses.add(address);
        }

        write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, html);
        // A folder of titles must open too, if it's asked for before the file
        if (path !== '/' && room?.base === path) {
          write(`${path.slice(1)}/index.html`, html);
        }
      }
      const urls = [...sitemapAddresses]
        .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)))
        .map(
          address =>
            `  <url>\n    <loc>${escapeHtml(SITE_URL + (address === '/' ? '/' : address))}</loc>\n  </url>`,
        )
        .join('\n');
      write(
        'sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );

      const notFound = index
        .replace(
          /<meta name="robots" content="[^"]*" \\/>/,
          '<meta name="robots" content="noindex, follow" />',
        )
        .replace(
          /<meta name="googlebot" content="[^"]*" \\/>/,
          '<meta name="googlebot" content="noindex, follow" />',
        )
        .replace(
          /<meta name="bingbot" content="[^"]*" \\/>/,
          '<meta name="bingbot" content="noindex, follow" />',
        )
        .replace(
          /<link rel="canonical" href="[^"]*" \\/>/,
          '',
        );
      write('404.html', notFound);
    },
  };
}
