/**
 *
 * Slide
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';

export function Description({ slide, offset }) {
  const active = offset === 0 ? true : false;

  React.useEffect(() => {}, [active]);

  return (
    <>
      <SlideContentInner
        className={`slideContentInner${active ? ' active' : ''}`}
      >
        <h2 className="slideTitle">{slide.title}</h2>
        {/* <h3 className="slideSubtitle">{slide.subtitle}</h3> */}
        <p className="slideDescription">{slide.description}</p>
      </SlideContentInner>
    </>
  );
}

const SlideContentInner = styled.div`
  transform-style: preserve-3d;
  transform: translateZ(2rem);
  transition: opacity 0.3s linear;
  text-shadow: 0 0.1rem 1rem #000;
  opacity: 0;
  height: auto;
  color: white;
  position: absolute;
  left: calc((100vw / 2) - 300px);
  width: 600px;

  &.active {
    opacity: 1;
  }

  .slideTitle {
    font-size: 1.2rem;
  }

  .slideSubtitle,
  .slideTitle {
    word-break: keep-all;
    font-weight: normal;
    letter-spacing: 0.2ch;
    padding-right: 10px;
    text-transform: uppercase;
    margin: 0;
  }

  .slideSubtitle::before {
    content: '— ';
  }

  .slideDescription {
    margin: 0;
    font-size: 1rem;
    letter-spacing: 0.2ch;
  }

  @media only screen and (min-width: 320px) and (orientation: portrait) {
    flex-direction: column;
    height: auto;
    top: 320px;
    color: white;
    width: 300px;
    left: calc((100vw / 2) - 145px);
    padding-right: 15px;

    .slideTitle {
      font-size: 1rem;
    }

    .slideDescription {
      font-size: 0.8rem;
    }
  }

  @media only screen and (min-width: 768px) and (orientation: portrait) {
    top: 435px;
    width: 500px;
    left: calc((100vw / 2) - 200px);

    .slideTitle {
      font-size: 1.2rem;
    }

    .slideDescription {
      font-size: 1rem;
    }
  }

  @media only screen and (min-width: 1024px) and (orientation: portrait) {
    width: 500px;
    left: calc((100vw / 2) - 200px);
  }

  @media only screen and (min-width: 320px) and (orientation: landscape) {
    top: 175px;
    width: 500px;
    left: calc((100vw / 2) - 250px);

    .slideTitle {
      font-size: 0.8rem;
    }

    .slideDescription {
      font-size: 0.65rem;
    }
  }

  @media only screen and (min-width: 900px) and (orientation: landscape) {
    top: 440px;
    width: 500px;
    left: calc((100vw / 2) - 200px);

    .slideTitle {
      font-size: 1rem;
    }

    .slideDescription {
      font-size: 0.85rem;
    }
  }

  @media only screen and (min-width: 1366px) and (orientation: landscape) {
    top: 645px;
    width: 700px;
    left: calc((100vw / 2) - 300px);

    .slideTitle {
      font-size: 2rem;
    }

    .slideDescription {
      font-size: 1.2rem;
    }
  }
`;
