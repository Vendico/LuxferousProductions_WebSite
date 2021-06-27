import * as React from 'react';
import styled from 'styled-components/macro';
import { Logo } from './Logo';
import { StyleConstants } from 'styles/StyleConstants';
import { Nav } from './Nav';
import { PageWrapper } from '../PageWrapper';

export function NavBar() {
  return (
    <Wrapper>
      <PageWrapper>
        <Logo />
        <Nav />
      </PageWrapper>
    </Wrapper>
  );
}

const Wrapper = styled.header`
  box-shadow: 0 1px 0 0 ${p => p.theme.borderLight};
  // height: ${StyleConstants.NAV_BAR_HEIGHT};
  display: flex;
  padding: 5px;
  // position: fixed;
  top: 0;
  width: 100%;
  background-color: ${p => p.theme.background};
  z-index: 2;

  @media only screen and (min-width: 320px) {
    // width: 320px;
  }

  @media only screen and (min-width: 375px) {
    // width: 375px;
  }

  @media only screen and (min-width: 480px) {
    // width: 480px;
  }

  /* Mobile phones/Tablets/Phablets ------- */
  @media only screen and (min-width: 600px) {
    // width: 100%;
  }

  /* Tablets/Phablets ----------- */
  @media only screen and (min-width: 800px) {
    // flex-direction: row;
  }

  /* Desktop/Laptops ----------- */
  @media only screen and (min-width: 1024px) {
    // width: 1024px;
  }

  /* Desktop/Laptops ----------- */
  @media only screen and (min-width: 1200px) {
    // width: 1200px;
  }

  @supports (backdrop-filter: blur(10px)) {
    backdrop-filter: blur(10px);
    background-color: ${p =>
      p.theme.background.replace(
        /rgba?(\(\s*\d+\s*,\s*\d+\s*,\s*\d+)(?:\s*,.+?)?\)/,
        'rgba$1,0.75)',
      )};
  }

  ${PageWrapper} {
    display: flex;
    align-items: center;
    justify-content: space-between;

    @media only screen and (min-width: 320px) {
      flex-direction: column;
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
      flex-direction: row;
    }

    /* Desktop/Laptops ----------- */
    @media only screen and (min-width: 1024px) {
      //selectors
    }

    /* Desktop/Laptops ----------- */
    @media only screen and (min-width: 1200px) {
      //selectors
    }
  }
`;
