import React from 'react';
import { H2 } from './H2';
import { P } from './P';

export interface IFilm {
  title: string;
  description: string;
}

export function Film({ title, description }) {
  return (
    <div>
      {console.log('title: ' + title)}

      <H2>{title}</H2>
      <P>{description}</P>
    </div>
  );
}
