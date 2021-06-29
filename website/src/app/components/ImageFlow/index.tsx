/**
 *
 * ImageFlow
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';
import { Slide } from './Slide';

export interface IImageFlowSlide {
  title: string;
  description: string;
  image: string;
}

export function ImageFlow(props: { slides: IImageFlowSlide[] }) {
  const { slides } = props;
  const initialState = {
    slideIndex: 0,
  };

  const slidesReducer = (state, event) => {
    if (event.type === 'NEXT') {
      return {
        ...state,
        slideIndex: (state.slideIndex + 1) % slides.length,
      };
    }
    if (event.type === 'PREV') {
      return {
        ...state,
        slideIndex:
          state.slideIndex === 0 ? slides.length - 1 : state.slideIndex - 1,
      };
    }
  };
  const [state, dispatch] = React.useReducer(slidesReducer, initialState);

  return (
    <SlidesWrapper>
      <button
        className="left"
        onClick={() => dispatch({ type: 'PREV' })}
        title="Scroll Left"
      >
        ‹
      </button>
      <Slides>
        {[...slides, ...slides, ...slides].map((slide, i) => {
          let offset = slides.length + (state.slideIndex - i);
          return <Slide slide={slide} offset={offset} key={i} />;
        })}
      </Slides>
      <button
        className="right"
        onClick={() => dispatch({ type: 'NEXT' })}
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

  > button {
    appearance: none;
    background: transparent;
    border: none;
    color: white;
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
    flex-grow: 1;
  }
  .right {
    flex-grow: 2;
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
