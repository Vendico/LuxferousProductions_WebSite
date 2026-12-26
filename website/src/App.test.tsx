import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { App } from './App';
import { slotOf } from './Filmstrip';
import { titles } from './titles';

const open = (path: string) => {
  window.history.replaceState(null, '', path);
  render(<App />);
};
const heading = () => screen.getByRole('heading', { level: 1 }).textContent;

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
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
  fireEvent.click(within(series).getByRole('button', { name: /Cobalt Blue/ }));
  expect(heading()).toBe('Cobalt Blue');
});

test('credits show only for a title that has them', () => {
  open('/');
  expect(screen.queryByRole('region', { name: 'Credits' })).toBeNull();
  const series = screen.getByRole('region', { name: 'Web series' });
  fireEvent.click(within(series).getByRole('button', { name: /Grande Mal/ }));
  const credits = within(screen.getByRole('region', { name: 'Credits' }));
  expect(credits.getByText('John Doe')).toBeTruthy();
  expect(
    credits
      .getByRole('link', { name: 'Grande Mal on IMDb' })
      .getAttribute('href'),
  ).toBe('https://www.imdb.com/title/tt4425140/');
});

test('swiping the filmstrip changes the title', () => {
  open('/');
  const strip = document.querySelector('.strip')!;
  fireEvent.touchStart(strip, { touches: [{ clientX: 200, clientY: 100 }] });
  fireEvent.touchEnd(strip, {
    changedTouches: [{ clientX: 100, clientY: 110 }],
  });
  expect(heading()).toBe(titles[1].name);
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

test('the menu opens a page of films only, and one of web series only', () => {
  open('/');
  const menu = within(screen.getByRole('navigation'));

  fireEvent.click(menu.getByRole('link', { name: 'Films' }));
  expect(window.location.pathname).toBe('/films');
  expect(document.title).toBe('Films - Luxferous Productions');
  const films = titles.filter(t => !t.series).map(t => t.name);
  expect(stepThrough(films.length + 1)).toEqual([...films, films[0]]);

  fireEvent.click(menu.getByRole('link', { name: 'Web series' }));
  expect(window.location.pathname).toBe('/web-series');
  const series = titles.filter(t => t.series).map(t => t.name);
  expect(stepThrough(series.length + 1)).toEqual([...series, series[0]]);
  expect(screen.queryByRole('region', { name: 'Films' })).toBeNull();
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
  expect(names).toEqual(["Devil's Circus", 'Stranger', 'Grande Mal']);
  expect(screen.getByText('Outstanding Drama Series')).toBeTruthy();
  const urlOf = (name: string) =>
    screen.getByRole('link', { name }).getAttribute('href');
  expect(urlOf('See it at Moxie Cinema')).toBe(
    'https://www.moxiecinema.com/films/devils-circus',
  );
  expect(urlOf('Stranger on IMDb')).toBe(
    'https://www.imdb.com/title/tt3564022/',
  );
});

test('an unknown address says so', () => {
  open('/nope');
  expect(heading()).toBe('Page not found');
});
