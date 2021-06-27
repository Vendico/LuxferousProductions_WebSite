/**
 *
 * Featured
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';
import { Film, IFilm } from '../../../components/Film/index';
import { Title } from '../../../components/elements/Title';
import { ImageFlow } from '../../../components/ImageFlow';

export function Featured() {
  const films: IFilm[] = [
    {
      title: 'King Toad',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut pharetra sit amet aliquam id diam maecenas ultricies.',
    },
    {
      title: 'Penny Man',
      description:
        'Risus viverra adipiscing at in tellus. Laoreet id donec ultrices tincidunt. Diam maecenas ultricies mi eget mauris pharetra et.',
    },
    {
      title: 'Creeps',
      description:
        'Elit eget gravida cum sociis natoque penatibus et. In mollis nunc sed id semper risus in hendrerit gravida.',
    },
    {
      title: 'Top Secret Crush',
      description:
        'Nascetur ridiculus mus mauris vitae ultricies. Posuere morbi leo urna molestie at.',
    },
    {
      title: 'Bury The Hatchet',
      description:
        'Lacus viverra vitae congue eu consequat ac felis. Id nibh tortor id aliquet lectus proin.',
    },
  ];

  return (
    <Div>
      <Title>Featured Films</Title>
      <ImageFlow></ImageFlow>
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
