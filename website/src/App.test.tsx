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
  const series = document.getElementById('series')!;
  fireEvent.click(within(series).getByRole('button', { name: /Cobalt Blue/ }));
  expect(heading()).toBe('Cobalt Blue');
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
  '/filmography.html',
  '/index.html',
])('%s shows the films', path => {
  open(path);
  expect(heading()).toBe(titles[0].name);
});

test('the old misspelled address still works', () => {
  open('/filmogrophy');
  expect(heading()).toBe(titles[0].name);
  expect(window.location.pathname).toBe('/filmography');
});

test('an unknown address says so', () => {
  open('/nope');
  expect(heading()).toBe('Page not found');
});
