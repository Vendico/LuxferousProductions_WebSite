import * as React from 'react';
import styled from 'styled-components/macro';
import { ReactComponent as CRALogo } from './assets/cra-logo.svg';
import { Link } from './Link';

export function Logo() {
  return (
    <Wrapper>
      <Title>
        <Link to={process.env.PUBLIC_URL + '/'}>Luxferous Productions</Link>
      </Title>
      <CRALogo className="logo" />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  align-items: center;

  .logo {
    width: 2.5rem;
    height: 2.5rem;
  }
`;

const Title = styled.div`
  font-size: 1.25rem;
  color: ${p => p.theme.text};
  font-weight: bold;
  margin-right: 1rem;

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
    font-size: 1.25rem;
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

const Description = styled.div`
  font-size: 0.875rem;
  color: ${p => p.theme.textSecondary};
  font-weight: normal;
`;
