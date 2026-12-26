import * as React from 'react';
import styled from 'styled-components/macro';
import { ReactComponent as DocumentationIcon } from './assets/documentation-icon.svg';

export function Nav() {
  return (
    <Wrapper>
      <Item href="/filmography" target="_self" title="Filmography">
        <DocumentationIcon />
        Filmography
      </Item>
      {/* Hidden until these pages exist: /events, /awards, /about */}
    </Wrapper>
  );
}

const Wrapper = styled.nav`
  display: flex;
  flex-wrap: wrap;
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
`;
