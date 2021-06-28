import * as React from 'react';
import styled from 'styled-components/macro';
import { Title } from '../../components/elements/Title';
import { Lead } from '../../components/elements/Lead';
import { A } from '../../components/elements/A';

export function Masthead() {
  return (
    <Wrapper>
      <Title>Masthead Title</Title>
      <Lead>Masthead description</Lead>
    </Wrapper>
  );
}

const Wrapper = styled.main`
  // height: 33vh;
  // box-sizing: content-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: 100px;
`;
