import * as React from 'react';
import styled from 'styled-components/macro';
import { ReactComponent as DocumentationIcon } from './assets/documentation-icon.svg';
import { ReactComponent as GithubIcon } from './assets/github-icon.svg';

export function Nav() {
  return (
    <Wrapper>
      <Item href="/filmogrophy" target="_self" title="Filmogrophy">
        <DocumentationIcon />
        Filmogrophy
      </Item>
      <Item href="/events" target="_self" title="Events">
        <DocumentationIcon />
        Events
      </Item>
      <Item href="/awards" target="_self" title="Awards">
        <GithubIcon />
        Awards
      </Item>
      <Item href="/about" target="_self" title="About">
        <GithubIcon />
        About
      </Item>
    </Wrapper>
  );
}

const Wrapper = styled.nav`
  display: flex;
  margin-right: -1rem;

  @media only screen and (min-width: 320px) {
    margin-right: 0;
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
    margin-right: -1rem;
  }

  /* Desktop/Laptops ----------- */
  @media only screen and (min-width: 1024px) {
    //selectors
  }

  /* Desktop/Laptops ----------- */
  @media only screen and (min-width: 1200px) {
    //selectors
  }
`;

const Item = styled.a`
  align-items: center;
  color: ${p => p.theme.primary};
  cursor: pointer;
  text-decoration: none;
  display: flex;
  padding: 0.25rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.4;
  }

  .icon {
    margin-right: 0.25rem;
  }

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
`;
