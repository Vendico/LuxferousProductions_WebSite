import * as React from 'react';
import styled from 'styled-components/macro';
import { Logo } from './Logo';
import { StyleConstants } from 'styles/StyleConstants';
import { Nav } from './Nav';
import { PageWrapper } from '../PageWrapper';

export function NavBar() {
  return (
    <Wrapper>
      <Logo />
      <Nav />
    </Wrapper>
  );
}

const Wrapper = styled.header`
  align-items: center;
  background-color: ${p => p.theme.background};
  box-shadow: 0 1px 0 0 ${p => p.theme.borderLight};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 5px;
  top: 0;
  width: 100%;
  z-index: 2;

  /* Tablets/Phablets ----------- */
  @media only screen and (min-width: 768px) {
    flex-direction: row;
  }

  @supports (backdrop-filter: blur(10px)) {
    backdrop-filter: blur(10px);
    background-color: ${p =>
      p.theme.background.replace(
        /rgba?(\(\s*\d+\s*,\s*\d+\s*,\s*\d+)(?:\s*,.+?)?\)/,
        'rgba$1,0.75)',
      )};
  }
`;
