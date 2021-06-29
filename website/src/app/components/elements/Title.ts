import styled from 'styled-components/macro';

export const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: ${p => p.theme.text};
  margin: 1rem 0;

  @media only screen and (min-width: 320px) and (orientation: portrait) {
    font-size: 1.25rem;
    margin: 0;
  }

  @media only screen and (min-width: 768px) and (orientation: portrait) {
    font-size: 1.55rem;
    margin: 0.8rem 0;
  }

  @media only screen and (min-width: 320px) and (orientation: landscape) {
    font-size: 1.55rem;
    margin: 0;
  }

  @media only screen and (min-width: 900px) and (orientation: landscape) {
    font-size: 2.5rem;
    margin: 1rem 0;
  }

  @media only screen and (min-width: 1366px) and (orientation: landscape) {
    font-size: 3rem;
    margin: 1rem 0;
  }
`;
