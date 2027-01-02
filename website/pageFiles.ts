import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';
import { runnerImport, type Plugin } from 'vite';
import type { metaOf } from './src/meta';
import type { Place } from './src/pages';
import { CARD, namedBy, SITE_NAME, SITE_URL, YOUTUBE } from './src/site.ts';
import type { Title } from './src/titles';

type Meta = ReturnType<typeof metaOf>;

type Picture = Pick<Title, 'poster' | 'shape'>;

const CARD_MARGIN = 30;
const CARD_GAP = 24;
const CARD_POSTERS = 4;

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Puts everything in the head that depends on the page. */
function addHead(index: string, { title, url, tags }: Meta, data?: object) {
  const lines = [`<title>${escapeHtml(title)}</title>`];
  for (const [tag, content] of Object.entries(tags)) {
    if (!content) continue;
    lines.push(
      `<meta ${namedBy(tag)}="${tag}" content="${escapeHtml(content)}" />`,
    );
  }
  if (url) lines.push(`<link rel="canonical" href="${escapeHtml(url)}" />`);
  if (data) {
    // "<" could end the script early
    const json = JSON.stringify(data).replaceAll('<', '\\u003c');
    lines.push(`<script type="application/ld+json">${json}</script>`);
  }
  // A function, because "$" has a meaning in replacement text
  return index.replace(
    '</head>',
    () => `${lines.map(line => `  ${line}\n  `).join('')}</head>`,
  );
}

/** Describes the page to search engines, in the terms of schema.org. */
function structuredData({ showing }: Place, meta: Meta) {
  const { name, description, url, picture } = meta;
  const publisher = { '@id': `${SITE_URL}/#organization` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        ...publisher,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        // Google wants at least 112 pixels each way, which lp.png isn't
        logo: `${SITE_URL}/logo.png`,
        sameAs: [YOUTUBE],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        publisher,
      },
      {
        '@type': !showing
          ? 'WebPage'
          : showing.kind === 'series'
            ? 'TVSeries'
            : 'Movie',
        name,
        description,
        url,
        image: picture,
        // The same title on IMDb and elsewhere
        sameAs: showing?.links?.map(link => link.url),
      },
    ],
  };
}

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
  /** Where the build put each picture in src/. */
  const pictures = new Map<string, string>();
  return {
    name: 'page-files',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    generateBundle(_, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== 'asset') continue;
        for (const source of file.originalFileNames) {
          pictures.set(source, file.fileName);
        }
      }
    },
    async closeBundle() {
      const { module } = await runnerImport<typeof import('./src/prerender')>(
        './src/prerender.tsx',
      );
      const { places, mainAddress, metaOf, cardOf, renderAt } = module;
      /** Fills in the page's content. The build gives pictures new addresses. */
      const addBody = (html: string, path: string) => {
        const body = renderAt(path).replace(
          /\/(src\/[^"]+\.jpg)/g,
          (_, source) => {
            const built = pictures.get(source);
            if (!built) throw new Error(`The build has no ${source}`);
            return `/${built}`;
          },
        );
        return html.replace(
          '<div id="root"></div>',
          () => `<div id="root">${body}</div>`,
        );
      };
      const index = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const write = (file: string, content: string | Buffer) => {
        const path = resolve(outDir, file);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, content);
      };

      const home = places.get('/')!.room!.shelves.flatMap(s => s.titles);
      /** Each place's file, still without its content, by its main address. */
      const pages = new Map<string, string>();
      for (const [path, place] of places) {
        const { room, gallery, showing } = place;
        const address = mainAddress(place);

        let html = pages.get(address);
        if (!html) {
          const onPage = room
            ? room.shelves.flatMap(s => s.titles)
            : (gallery?.clips.map(c => ({
                poster: c.still,
                shape: gallery.upright ? 9 / 16 : 16 / 9,
              })) ?? home.filter(t => t.award));
          write(
            cardOf(address).slice(1),
            await drawCard(showing ? [showing] : pick(onPage)),
          );

          const meta = metaOf(place);
          html = addHead(index, meta, structuredData(place, meta));
          pages.set(address, html);
        }

        const page = addBody(html, path);
        write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, page);
        // A folder of titles must open too, if it's asked for before the file
        if (path !== '/' && room?.base === path) {
          write(`${path.slice(1)}/index.html`, page);
        }
      }
      write('404.html', addBody(addHead(index, metaOf()), '/404'));

      const urls = [...pages.keys()].map(
        address =>
          `  <url><loc>${escapeHtml(SITE_URL + address)}</loc></url>\n`,
      );
      write(
        'sitemap.xml',
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          `${urls.join('')}</urlset>\n`,
      );
      const robots = readFileSync(resolve(outDir, 'robots.txt'), 'utf8');
      write('robots.txt', `${robots}\nSitemap: ${SITE_URL}/sitemap.xml\n`);
    },
  };
}
