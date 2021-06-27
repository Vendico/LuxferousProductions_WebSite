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
      <button onClick={() => dispatch({ type: 'PREV' })}>‹</button>
      <button onClick={() => dispatch({ type: 'NEXT' })}>›</button>
      <Slides>
        {[...slides, ...slides, ...slides].map((slide, i) => {
          let offset = slides.length + (state.slideIndex - i);
          return <Slide slide={slide} offset={offset} key={i} />;
        })}
      </Slides>
    </SlidesWrapper>
  );
}

const SlidesWrapper = styled.div`
  box-sizing: border-box;
  position: relative;
`;

const Slides = styled.div`
  display: grid;
  justify-content: center;
  width: 90vw;
  overflow: hidden;

  @media only screen and (min-width: 320px) {
    //selectors
  }

  @media only screen and (min-width: 480px) {
    //selectors
  }

  /* Mobile phones/Tablets/Phablets ------- */
  @media only screen and (min-width: 600px) {
    //selectors
  }

  /* Tablets/Phablets ----------- */
  @media only screen and (min-width: 800px) {
    //selectors
  }

  /* Desktop/Laptops ----------- */
  @media only screen and (min-width: 1024px) {
    //selectors
  }

  /* Desktop/Laptops ----------- */
  @media only screen and (min-width: 1200px) {
    //selectors
  }

  > .slide {
    grid-area: 1 / -1;
  }

  > button {
    appearance: none;
    background: transparent;
    border: none;
    color: white;
    position: absolute;
    font-size: 5rem;
    width: 5rem;
    height: 5rem;
    top: 430px;
    transition: opacity 0.3s;
    opacity: 0.7;
    z-index: 5;

    &:hover {
      opacity: 1;
    }

    &:focus {
      outline: none;
    }

    &:first-child {
      left: -50%;
    }
    &:last-child {
      right: -50%;
    }
  }
`;
