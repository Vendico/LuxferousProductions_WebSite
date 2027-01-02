import { readFileSync } from 'node:fs';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi, type Mock } from 'vitest';
import { App } from './App';
import { slotOf } from './Filmstrip';
import { metaOf } from './meta';
import { addressOf, places } from './pages';
import { clips, music, vintage } from './galleries';
import { renderAt } from './prerender';
import { titles } from './titles';

const open = (path: string) => {
  window.history.replaceState(null, '', path);
  render(<App />);
};
const heading = () => screen.getByRole('heading', { level: 1 }).textContent;

let animate: Mock;
const preferReducedMotion = (matches: boolean) => {
  window.matchMedia = () => ({ matches }) as MediaQueryList;
};

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  // jsdom has none of these
  animate = Element.prototype.animate = vi.fn();
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event('close'));
  };
  preferReducedMotion(false);
});
afterEach(cleanup);

test('Next goes through every title and round to the first', () => {
  open('/');
  const seen = titles.map(() => {
    const name = heading();
    fireEvent.click(screen.getByRole('button', { name: 'Next title' }));
    return name;
  });
  expect(seen).toEqual(titles.map(t => t.name));
  expect(heading()).toBe(titles[0].name);
});

test('Previous goes from the first title to the last', () => {
  open('/');
  fireEvent.click(screen.getByRole('button', { name: 'Previous title' }));
  expect(heading()).toBe(titles[titles.length - 1].name);
});

test.each(['/', '/clips', '/awards', '/not-found'])(
  '%s has a working skip-link target',
  path => {
    open(path);
    const skipLink = screen.getByRole('link', {
      name: 'Skip to main content',
    });
    const navigation = screen.getByRole('navigation', { name: 'Main' });
    const main = screen.getByRole('main');

    expect(skipLink.getAttribute('href')).toBe('#main-content');
    expect(
      skipLink.compareDocumentPosition(navigation) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(main.id).toBe('main-content');
    expect(main.tabIndex).toBe(-1);
  },
);

test('one step never moves a visible poster across the strip', () => {
  const count = titles.length;
  for (let index = 0; index < count; index++) {
    for (let position = 0; position < count; position++) {
      const before = slotOf(position, index, count);
      const after = slotOf(position, (index + 1) % count, count);
      // Only the poster parked furthest left may wrap to the far end
      expect(after).toBe(before === -2 ? count - 3 : before - 1);
    }
  }
});

test('choosing a title from a list shows it at the top', () => {
  open('/');
  const series = screen.getByRole('region', { name: 'Web series' });
  fireEvent.click(within(series).getByRole('link', { name: /Cobalt Blue/ }));
  expect(heading()).toBe('Cobalt Blue');
});

test('Brent and Joel are credited only on titles with known credits', () => {
  open('/');
  expect(screen.queryByText('Joel Rook')).toBeNull();
  const series = screen.getByRole('region', { name: 'Web series' });
  fireEvent.click(within(series).getByRole('link', { name: /Grande Mal/ }));
  expect(screen.getByText('Joel Rook').parentElement!.textContent).toBe(
    'Joel Rook Writer, plays John Doe',
  );
});

test('a video plays only after a press, and stops when closed', () => {
  open('/films/king-toad');
  expect(document.querySelector('iframe')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Watch trailer' }));
  expect(document.querySelector('iframe')!.src).toContain('Xt9hNDcLugg');

  fireEvent.keyDown(document.body, { key: 'ArrowRight' });
  expect(heading()).toBe('King Toad');

  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(document.querySelector('iframe')).toBeNull();
  fireEvent.keyDown(document.body, { key: 'ArrowRight' });
  expect(heading()).toBe('Penny Man');
});

test('a series plays its whole playlist from the first episode', () => {
  open('/web-series/grande-mal');
  fireEvent.click(screen.getByRole('button', { name: 'Watch season 2' }));
  const { src } = document.querySelector('iframe')!;
  expect(src).toContain('/embed/EJyAkDqORJI?');
  expect(src).toContain('list=PLhdIghekTs8zW5_kuXKy1Wh_2TonQxmzr');
});

test('Behind the scenes plays every clip, one after another', () => {
  open('/films/penny-man');
  fireEvent.click(screen.getByRole('button', { name: 'Behind the scenes' }));
  const { src } = document.querySelector('iframe')!;
  expect(src).toContain('/embed/xHxn8mRaQAQ?');
  expect(src).toContain('playlist=cMnPdb-iyoQ,SV-oZ4Yw-Wo,EYY2IkbvW4o');
});

const drag = (from: number, to: number) => {
  const strip = document.querySelector('.strip')!;
  strip.setPointerCapture = () => {};
  const at = (clientX: number) => ({
    clientX,
    pointerId: 1,
    isPrimary: true,
    button: 0,
  });
  fireEvent.pointerDown(strip, at(from));
  fireEvent.pointerMove(strip, at(to));
  fireEvent.pointerUp(strip, at(to));
};

test('each page lists everything inside its main content', () => {
  open('/');
  const main = within(screen.getByRole('main'));
  expect(main.getAllByRole('region')).toHaveLength(3);
  expect(main.queryByRole('navigation')).toBeNull();
});

/** What screen readers are told, apart from what has the focus. */
const announced = () =>
  screen
    .getAllByRole('status')
    .map(status => status.textContent)
    .filter(Boolean);

const again = 'Press Enter again to skip to the content.';

test('a menu link keeps the focus, and the new page is announced', () => {
  open('/titles/creeps');
  const pages = {
    Films: 'Films, 8 titles.',
    'Web series': 'Web series, 5 titles.',
    Awards: 'Awards, 3 titles.',
    Clips: 'Clips, 21 videos. Short moments from the films and web series.',
    'Luxferous Productions': `Home, ${titles.length} titles.`,
  };
  for (const [name, summary] of Object.entries(pages)) {
    const header = within(screen.getByRole('banner'));
    fireEvent.click(header.getByRole('link', { name }));
    const link = within(screen.getByRole('banner')).getByRole('link', { name });
    expect(document.activeElement, name).toBe(link);
    expect(announced()).toEqual([`${summary} ${again}`]);
  }
});

test('pressing a menu link again skips to the content', () => {
  open('/films');
  const menu = within(screen.getByRole('navigation'));
  const link = menu.getByRole('link', { name: 'Web series' });
  fireEvent.click(link);
  // Holding Enter down isn't a second press
  expect(fireEvent.keyDown(link, { key: 'Enter', repeat: true })).toBe(false);
  expect(document.activeElement).toBe(link);

  // The buttons come first, and their group says which title is showing
  fireEvent.click(link);
  const group = screen.getByRole('group', { name: 'Devil’s Circus, 1 of 5' });
  const previous = within(group).getByRole('button', {
    name: 'Previous title',
  });
  expect(document.activeElement).toBe(previous);
  expect(announced()).toEqual([]);
  expect(window.location.pathname).toBe('/web-series');

  // Awards has no such buttons
  const awards = () =>
    within(screen.getByRole('navigation')).getByRole('link', {
      name: 'Awards',
    });
  fireEvent.click(awards());
  expect(document.activeElement).toBe(awards());
  fireEvent.click(awards());
  const h1 = screen.getByRole('heading', { level: 1 });
  expect(document.activeElement).toBe(h1);
});

test('the keyboard follows the order on screen', () => {
  open('/web-series');
  const inOrder = [
    screen.getByRole('button', { name: 'Previous title' }),
    screen.getByRole('button', { name: 'Next title' }),
    screen.getByRole('heading', { level: 1 }),
    screen.getByRole('link', { name: 'Moxie Cinema' }),
    screen.getByRole('button', { name: 'Watch trailer' }),
  ];
  const focusable = [
    ...screen.getByRole('main').querySelectorAll('h1, a, button'),
  ];
  expect(focusable.slice(0, inOrder.length)).toEqual(inOrder);
});

test('a link in the page moves the focus to the new heading', () => {
  open('/awards');
  fireEvent.click(screen.getByRole('link', { name: 'Stranger' }));
  const h1 = screen.getByRole('heading', { level: 1 });
  expect(document.activeElement).toBe(h1);
  expect(announced()).toEqual([]);
});

test('only one thing is announced at a time', () => {
  open('/');
  fireEvent.click(screen.getByRole('button', { name: 'Next title' }));
  fireEvent.click(screen.getByRole('button', { name: 'Previous title' }));
  expect(announced()).toEqual([`King Toad, 1 of ${titles.length}`]);
  // This page starts with the same title
  fireEvent.click(screen.getByRole('link', { name: 'Films' }));
  expect(announced()).toEqual([`Films, 8 titles. ${again}`]);
  fireEvent.click(screen.getByRole('button', { name: 'Next title' }));
  expect(announced()).toEqual(['Penny Man, 2 of 8']);
});

test('Back moves the focus to the heading, but the skip link keeps it', async () => {
  open('/films');
  fireEvent.click(screen.getByRole('link', { name: 'Awards' }));
  window.history.back();
  await waitFor(() => expect(heading()).toBe('King Toad'));
  const h1 = screen.getByRole('heading', { level: 1 });
  expect(document.activeElement).toBe(h1);

  const main = screen.getByRole('main');
  main.focus();
  fireEvent.popState(window);
  expect(document.activeElement).toBe(main);
});

test('the arrows announce the title and its place, and nothing else', () => {
  open('/films');
  expect(announced()).toEqual([]);
  const next = screen.getByRole('button', { name: 'Next title' });
  next.focus();
  fireEvent.click(next);
  expect(announced()).toEqual(['Penny Man, 2 of 8']);
  expect(document.activeElement).toBe(next);
  expect(document.querySelectorAll('[aria-live]')).toHaveLength(0);

  // The heading gets the focus here, so there's nothing to announce
  fireEvent.click(screen.getByRole('link', { name: /Creeps/ }));
  expect(announced()).toEqual([]);
});

test('screen readers skip the posters in the filmstrip', () => {
  open('/films');
  const strip = document.querySelector('.strip')!;
  expect(strip.getAttribute('aria-hidden')).toBe('true');
  // Pressing a poster mustn't put the focus on something hidden
  expect(fireEvent.mouseDown(strip.querySelector('button')!)).toBe(false);
});

test('dragging the filmstrip far enough changes the title', () => {
  open('/');
  drag(200, 180);
  expect(heading()).toBe(titles[0].name);
  drag(200, 100);
  expect(heading()).toBe(titles[1].name);
  drag(100, 200);
  expect(heading()).toBe(titles[0].name);
});

test('the arrow keys change the title', () => {
  open('/');
  fireEvent.keyDown(document.body, { key: 'ArrowRight' });
  expect(heading()).toBe(titles[1].name);
  fireEvent.keyDown(document.body, { key: 'ArrowRight', altKey: true });
  expect(heading()).toBe(titles[1].name);
  fireEvent.keyDown(document.body, { key: 'ArrowLeft' });
  expect(heading()).toBe(titles[0].name);
});

test('the text slides in only when the title changes', () => {
  open('/');
  expect(animate).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Next title' }));
  expect(animate).toHaveBeenCalled();
});

test('nothing slides in for people who turn animations off', () => {
  preferReducedMotion(true);
  open('/');
  fireEvent.click(screen.getByRole('button', { name: 'Next title' }));
  expect(heading()).toBe(titles[1].name);
  expect(animate).not.toHaveBeenCalled();
});

test('every title has an address that opens it', () => {
  for (const title of titles) {
    open(addressOf(title));
    expect(heading()).toBe(title.name);
    expect(document.title).toBe(`${title.name} - Luxferous Productions`);
    cleanup();
  }
});

test('the address follows the title, and Back returns to it', async () => {
  open('/films');
  fireEvent.click(screen.getByRole('button', { name: 'Next title' }));
  expect(window.location.pathname).toBe('/films/penny-man');
  expect(screen.getByText('2 of 8')).toBeTruthy();
  fireEvent.click(screen.getByRole('link', { name: 'Awards' }));
  expect(heading()).toBe('Awards');
  window.history.back();
  await waitFor(() => expect(heading()).toBe('Penny Man'));
});

test('each shape matches its poster', () => {
  for (const { name, poster, shape } of titles) {
    const jpeg = readFileSync(`.${poster}`);
    // Skip from marker to marker to the one that holds the size
    let at = 2;
    while (![0xc0, 0xc1, 0xc2].includes(jpeg[at + 1])) {
      at += 2 + jpeg.readUInt16BE(at + 2);
    }
    const size = jpeg.readUInt16BE(at + 7) / jpeg.readUInt16BE(at + 5);
    expect(shape, name).toBeCloseTo(size, 3);
  }
});

test.each([
  '/',
  '/filmography',
  '/filmography/',
  '/filmogrophy',
  '/index.html',
  '/films.html',
])('%s shows the films', path => {
  open(path);
  expect(heading()).toBe(titles[0].name);
});

const stepThrough = (count: number) =>
  Array.from({ length: count }, () => {
    const name = heading();
    fireEvent.click(screen.getByRole('button', { name: 'Next title' }));
    return name;
  });

test('the menu opens a page for each kind of title', () => {
  open('/');
  const menu = within(screen.getByRole('navigation'));

  fireEvent.click(menu.getByRole('link', { name: 'Films' }));
  expect(window.location.pathname).toBe('/films');
  expect(document.title).toBe('Films - Luxferous Productions');
  const films = titles.filter(t => !t.kind).map(t => t.name);
  expect(stepThrough(films.length + 1)).toEqual([...films, films[0]]);

  fireEvent.click(menu.getByRole('link', { name: 'Web series' }));
  expect(window.location.pathname).toBe('/web-series');
  const series = titles.filter(t => t.kind === 'series').map(t => t.name);
  expect(stepThrough(series.length + 1)).toEqual([...series, series[0]]);
  expect(screen.queryByRole('region', { name: 'Films' })).toBeNull();

  fireEvent.click(menu.getByRole('link', { name: 'Short films' }));
  expect(window.location.pathname).toBe('/short-films');
  const shorts = titles.filter(t => t.kind === 'short').map(t => t.name);
  expect(stepThrough(shorts.length + 1)).toEqual([...shorts, shorts[0]]);
});

test.each([
  ['Clips', clips],
  ['Music', music],
  ['Vintage', vintage],
])('the %s page plays each of its videos', (name, { clips }) => {
  open('/');
  const menu = within(screen.getByRole('navigation'));
  fireEvent.click(menu.getByRole('link', { name }));
  expect(heading()).toBe(name);
  expect(document.title).toBe(`${name} - Luxferous Productions`);
  for (const clip of clips) {
    fireEvent.click(screen.getByText(clip.name));
    expect(document.querySelector('iframe')!.src).toContain(clip.id);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  }
});

test('the Awards page lists every title that has an award', () => {
  open('/');
  const menu = within(screen.getByRole('navigation'));
  fireEvent.click(menu.getByRole('link', { name: 'Awards' }));
  expect(window.location.pathname).toBe('/awards');
  expect(document.title).toBe('Awards - Luxferous Productions');
  expect(heading()).toBe('Awards');
  const names = screen
    .getAllByRole('heading', { level: 2 })
    .map(h => h.textContent);
  expect(names).toEqual(['Devil’s Circus', 'Stranger', 'Grande Mal']);
  expect(screen.getByText('Won Outstanding Drama Series')).toBeTruthy();
  const urlOf = (name: string) =>
    screen.getByRole('link', { name }).getAttribute('href');
  expect(urlOf('Devil’s Circus on Moxie Cinema')).toBe(
    'https://www.moxiecinema.com/films/devils-circus',
  );
  expect(urlOf('See the laurel on Facebook')).toContain('fbid=');
  expect(urlOf('Stranger on IMDb')).toContain('tt3564022');
  expect(urlOf('Grande Mal on IMDb')).toContain('tt4425140');

  fireEvent.click(screen.getByRole('link', { name: 'Stranger' }));
  expect(window.location.pathname).toBe('/web-series/stranger');
  expect(heading()).toBe('Stranger');
  expect(urlOf('IMDb')).toBe('https://www.imdb.com/title/tt3564022/');
});

test('an unknown address says so', () => {
  open('/nope');
  expect(heading()).toBe('Page not found');
});

const tag = (name: string) =>
  document.head
    .querySelector(`meta[name="${name}"], meta[property="${name}"]`)
    ?.getAttribute('content');
const canonical = () =>
  document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');
const SITE = 'https://vendico.github.io';

test('the page tags follow the address', () => {
  open('/');
  expect(tag('description')).toContain('King Toad');
  expect(canonical()).toBe(`${SITE}/`);

  fireEvent.click(screen.getByRole('button', { name: 'Next title' }));
  // The home page has its own address for each film, but search engines
  // should list only the main one
  expect(window.location.pathname).toBe('/titles/penny-man');
  expect(canonical()).toBe(`${SITE}/films/penny-man`);
  expect(tag('og:url')).toBe(`${SITE}/films/penny-man`);
  expect(tag('og:title')).toBe('Penny Man');
  expect(tag('og:image')).toBe(`${SITE}/previews/films-penny-man.jpg`);
  expect(tag('twitter:image')).toBe(tag('og:image'));
});

test('search engines get real descriptions, not placeholders', () => {
  const describe = (path: string) => metaOf(places.get(path)).tags.description;
  expect(describe('/films')).toContain('King Toad');
  expect(describe('/films/king-toad')).toContain('redemption');
  for (const path of places.keys()) {
    expect(describe(path)).not.toContain('to come');
  }
});

test('the app takes over the page that the build drew', () => {
  const complain = vi.spyOn(console, 'error');
  for (const path of places.keys()) {
    window.history.replaceState(null, '', path);
    const container = document.createElement('div');
    container.innerHTML = renderAt(path);
    document.body.append(container);
    const drawn = container.querySelector('h1');
    expect(drawn?.textContent).toBeTruthy();
    render(<App />, { container, hydrate: true });
    // React complains about any difference, or draws the page again
    expect(container.querySelector('h1')).toBe(drawn);
    expect(complain).not.toHaveBeenCalled();
    cleanup();
    container.remove();
  }
});

test('other forms of an address share its main one', () => {
  for (const path of [
    '/films',
    '/films/',
    '/films.html',
    '/films/index.html',
  ]) {
    open(path);
    expect(canonical()).toBe(`${SITE}/films`);
    cleanup();
  }
});

test('search engines skip unknown addresses, but not the next page', () => {
  open('/nope');
  expect(tag('robots')).toContain('noindex');
  expect(canonical()).toBeUndefined();
  expect(tag('og:url')).toBeUndefined();
  fireEvent.click(screen.getByRole('link', { name: 'See all the titles' }));
  expect(tag('robots')).not.toContain('noindex');
  expect(canonical()).toBe(`${SITE}/`);
});

test('every main address is itself a page', () => {
  for (const place of places.values()) {
    const { url } = metaOf(place);
    expect(metaOf(places.get(url!.replace(SITE, ''))).url).toBe(url);
  }
});

test('only the scenes on either side of the current one are loaded', () => {
  open('/titles/creeps');
  const scenes = [...document.querySelectorAll<HTMLImageElement>('.scene')];
  const srcOf = (name: string) => titles.find(t => t.name === name)!.scene;
  expect(scenes.map(img => img.getAttribute('src'))).toEqual(
    ['Penny Man', 'Creeps', 'Top Secret Crush'].map(srcOf),
  );
  expect(document.querySelector('.scene.lit')!.getAttribute('src')).toBe(
    srcOf('Creeps'),
  );
});
