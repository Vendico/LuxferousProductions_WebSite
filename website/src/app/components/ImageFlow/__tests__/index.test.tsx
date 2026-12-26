import * as React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { ThemeProvider } from 'styled-components/macro';
import { themes } from 'styles/theme/themes';
import { ImageFlow } from '..';

const slides = ['A', 'B', 'C'].map(title => ({
  title,
  description: `${title} description`,
  image: `${title}.jpg`,
}));

const setup = () => {
  const { container, getByTitle } = render(
    <ThemeProvider theme={themes.dark}>
      <ImageFlow slides={slides} />
    </ThemeProvider>,
  );
  const offsets = () =>
    new Map(
      Array.from(container.querySelectorAll<HTMLElement>('.slide')).map(el => [
        el,
        Number(el.style.getPropertyValue('--offset')),
      ]),
    );
  const activeTitle = () =>
    container.querySelector('.slideContentInner.active .slideTitle')
      ?.textContent;
  return { getByTitle, offsets, activeTitle };
};

describe('<ImageFlow />', () => {
  it.each([
    ['Scroll Right', 1, ['B', 'C', 'A', 'B', 'C', 'A', 'B']],
    ['Scroll Left', -1, ['C', 'B', 'A', 'C', 'B', 'A', 'C']],
  ])(
    '%s keeps moving one step the same way past the loop point',
    (button, step, titles) => {
      const { getByTitle, offsets, activeTitle } = setup();
      expect(activeTitle()).toBe('A');

      (titles as string[]).forEach(title => {
        const before = offsets();
        fireEvent.click(getByTitle(button as string));
        expect(activeTitle()).toBe(title);

        const kept = Array.from(offsets()).filter(([el]) => before.has(el));
        expect(kept).toHaveLength(before.size - 1);
        kept.forEach(([el, offset]) =>
          expect(offset - before.get(el)!).toBe(step),
        );
      });
    },
  );
});
