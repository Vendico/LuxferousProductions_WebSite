import * as React from 'react';
import { Helmet } from 'react-helmet-async';
import { Film } from '../../components/Film/index';

export function Films() {
  return (
    <>
      <Helmet>
        <title>Films</title>
        <meta name="description" content="Films" />
      </Helmet>
      <span>Films</span>
      <Film title="Test1" description="test2" />
    </>
  );
}
