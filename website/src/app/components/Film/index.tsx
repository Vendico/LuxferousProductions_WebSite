import React from 'react';
import { H2 } from './H2';
import { P } from './P';

export function Film({ title, description }) {
  return (
    <div>
      <H2>{title}</H2>
      <P>{description}</P>
    </div>
  );
}
