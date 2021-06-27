/**
 *
 * WebSeries
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';
import { Film, IFilm } from '../../../components/Film/index';
import { Title } from '../../../components/elements/Title';

interface Props {}

export function WebSeries(props: Props) {
  const films: IFilm[] = [
    {
      title: "Devil's Circus",
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut pharetra sit amet aliquam id diam maecenas ultricies.',
    },
    {
      title: 'Stranger',
      description:
        'Risus viverra adipiscing at in tellus. Laoreet id donec ultrices tincidunt. Diam maecenas ultricies mi eget mauris pharetra et.',
    },
    {
      title: 'Cobalt Blue',
      description:
        'Elit eget gravida cum sociis natoque penatibus et. In mollis nunc sed id semper risus in hendrerit gravida.',
    },
    {
      title: 'Grande Mal',
      description:
        'Nascetur ridiculus mus mauris vitae ultricies. Posuere morbi leo urna molestie at.',
    },
  ];

  return (
    <Div>
      <Title>Web Series</Title>
      <Films>
        {films.map((film: IFilm) => (
          <Film title={film.title} description={film.description} />
        ))}
      </Films>
    </Div>
  );
}

const Div = styled.div`
  display: flex;
  flex-direction: column;
`;

const Films = styled.div`
  display: flex;
  justify-content: space-evenly;
`;
