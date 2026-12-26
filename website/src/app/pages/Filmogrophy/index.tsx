import * as React from 'react';
import { Helmet } from 'react-helmet-async';
import { NavBar } from 'app/components/NavBar';
import { Masthead } from './Masthead';
import { PageWrapper } from 'app/components/PageWrapper';
import { Featured } from './Featured';
import { WebSeries } from './WebSeries';

export function Filmogrophy() {
  return (
    <>
      <Helmet>
        <title>Filmography</title>
        <meta name="description" content="Luxferous Productions filmography" />
      </Helmet>
      <NavBar />
      <PageWrapper>
        {/* <Masthead /> */}
        <Featured />
        <WebSeries />
      </PageWrapper>
    </>
  );
}
