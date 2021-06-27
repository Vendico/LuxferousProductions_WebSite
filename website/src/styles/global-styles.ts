import { createGlobalStyle } from 'styled-components';
import { StyleConstants } from './StyleConstants';
/* istanbul ignore next */
export const GlobalStyle = createGlobalStyle`
  html,
  body {
    // width: 900px;
    // min-height: 800px;
    line-height: 1.5;
  }

  body {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    padding-top: ${StyleConstants.NAV_BAR_HEIGHT};
    background-color: ${p => p.theme.background};
  }

  body.fontLoaded {
    font-family: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  }
  
  p,
  label {
    line-height: 1.5em;
  }

  input, select, button {
    font-family: inherit;
    font-size: inherit;
  }

  .icon {
    width: 1.5rem;
    height: 1.5rem;
  }

  @media only screen and (min-width : 320px) {
    // body {
    //   width: 320px;
    // }
  }

  @media only screen and (min-width : 375px) {
    //selectors
  }

  @media only screen and (min-width : 480px) {
    //selectors
  }

  /* Mobile phones/Tablets/Phablets ------- */
    @media only screen and (min-width : 600px) {
    //selectors
  }

  /* Tablets/Phablets ----------- */
    @media only screen and (min-width : 800px) {
    //selectors
  }
  
  /* Desktop/Laptops ----------- */
    @media only screen and (min-width : 1024px) {
    //selectors
  }
  
  /* Desktop/Laptops ----------- */
    @media only screen and (min-width : 1200px) {
    //selectors
  }
`;
