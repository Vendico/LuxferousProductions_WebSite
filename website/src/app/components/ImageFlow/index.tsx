/**
 *
 * ImageFlow
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';
import { Slide } from './Slide';
import { Description } from './Description';

export interface IImageFlowSlide {
  title: string;
  description: string;
  image: string;
}

// How many slides to render on each side of the active one. It has to reach past
// the screen edge, with room to spare for fast clicking, so that slides are only
// ever added and removed out of sight.
const SLIDES_PER_SIDE = 15;

export function ImageFlow(props: { slides: IImageFlowSlide[] }) {
  const { slides } = props;
  // Counts up or down without limit. Wrapping it at the ends of the list would
  // animate the whole strip back to the start.
  const [position, setPosition] = React.useState(0);

  const visiblePositions = Array.from(
    { length: SLIDES_PER_SIDE * 2 + 1 },
    (_, i) => position - SLIDES_PER_SIDE + i,
  );

  return (
    <SlidesWrapper>
      <button
        className="left"
        onClick={() => setPosition(p => p - 1)}
        title="Scroll Left"
      >
        ‹
      </button>
      <Slides>
        {visiblePositions.map(slidePosition => {
          const slide =
            slides[
              ((slidePosition % slides.length) + slides.length) % slides.length
            ];
          const offset = position - slidePosition;
          return (
            <React.Fragment key={slidePosition}>
              <Slide slide={slide} offset={offset} />
              <Description slide={slide} offset={offset} />
            </React.Fragment>
          );
        })}
      </Slides>
      <button
        className="right"
        onClick={() => setPosition(p => p + 1)}
        title="Scroll Right"
      >
        ›
      </button>
    </SlidesWrapper>
  );
}

const SlidesWrapper = styled.div`
  // box-sizing: border-box;
  display: flex;
  flex-direction: row;
  position: relative;
  width: 100%;

  --background: white;
  --borderSize: 5px;
  --sizeRectWidth: 15px;
  --sizeRectHeight: 20px;

  @media only screen and (min-width: 320px) and (orientation: portrait) {
    --borderSize: 2px;
    --sizeRectWidth: 7px;
    --sizeRectHeight: 10px;
  }

  @media only screen and (min-width: 768px) and (orientation: portrait) {
    --borderSize: 3px;
    --sizeRectWidth: 9px;
    --sizeRectHeight: 12px;
  }

  @media only screen and (min-width: 320px) and (orientation: landscape) {
    --borderSize: 2px;
    --sizeRectWidth: 7px;
    --sizeRectHeight: 10px;
  }

  @media only screen and (min-width: 900px) and (orientation: landscape) {
    --borderSize: 4px;
    --sizeRectWidth: 11px;
    --sizeRectHeight: 16px;
  }

  @media only screen and (min-width: 1366px) and (orientation: landscape) {
    --borderSize: 5px;
    --sizeRectWidth: 15px;
    --sizeRectHeight: 20px;
  }

  background-image: linear-gradient(
      to bottom,
      var(--background) var(--sizeRectWidth),
      transparent var(--sizeRectWidth)
    ),
    linear-gradient(
      to right,
      var(--background) var(--sizeRectWidth),
      transparent var(--sizeRectWidth)
    ),
    linear-gradient(
      to bottom,
      var(--background) var(--sizeRectWidth),
      transparent var(--sizeRectWidth)
    ),
    linear-gradient(
      to bottom,
      var(--background) var(--sizeRectWidth),
      transparent var(--sizeRectWidth)
    ),
    linear-gradient(
      to right,
      var(--background) var(--sizeRectWidth),
      transparent var(--sizeRectWidth)
    ),
    linear-gradient(
      to bottom,
      var(--background) var(--sizeRectWidth),
      transparent var(--sizeRectWidth)
    );
  background-size: calc(var(--sizeRectWidth) * 2) var(--borderSize),
    calc(var(--sizeRectWidth) * 2) var(--sizeRectHeight),
    calc(var(--sizeRectWidth) * 2) var(--borderSize),
    calc(var(--sizeRectWidth) * 2) var(--borderSize),
    calc(var(--sizeRectWidth) * 2) var(--sizeRectHeight),
    calc(var(--sizeRectWidth) * 2) var(--borderSize);
  background-repeat: repeat-x;
  background-position: 0 0, var(--borderSize) var(--borderSize),
    0 calc(var(--borderSize) + var(--sizeRectHeight)),
    0 calc(100% - calc(var(--borderSize) + var(--sizeRectHeight) + 5px)),
    var(--borderSize) calc(100% - var(--borderSize) - 5px),
    0 calc(100% - calc(var(--borderSize) + 5px));
  padding: calc(var(--sizeRectWidth) * 3) 0;
  box-sizing: border-box;

  > button {
    appearance: none;
    background: transparent;
    border: none;
    color: ${p => p.theme.text};
    // position: absolute;
    font-size: 5rem;
    height: 400px;
    transition: opacity 0.3s;
    opacity: 0.7;
    z-index: 5;

    &:hover {
      opacity: 1;
    }

    &:focus {
      outline: none;
    }
  }

  .left {
    // flex-grow: 1;
  }
  .right {
    // flex-grow: 2;
  }

  @media only screen and (min-width: 320px) and (orientation: portrait) {
    > button {
      height: 300px;
    }
  }

  @media only screen and (min-width: 768px) and (orientation: portrait) {
    > button {
      height: 400px;
    }
  }

  @media only screen and (min-width: 320px) and (orientation: landscape) {
    width: 100%;
    > button {
      height: 145px;
    }
  }

  @media only screen and (min-width: 900px) and (orientation: landscape) {
    > button {
      height: 400px;
    }
  }

  @media only screen and (min-width: 1366px) and (orientation: landscape) {
    > button {
      height: 575px;
    }
  }
`;

const Slides = styled.div`
  display: grid;
  justify-content: center;
  overflow: hidden;
  width: 100%;

  > .slide {
    grid-area: 1 / -1;
  }
`;
