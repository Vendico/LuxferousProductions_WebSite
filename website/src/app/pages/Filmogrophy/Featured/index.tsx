/**
 *
 * Featured
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';
import { Title } from '../../../components/elements/Title';
import { ImageFlow, IImageFlowSlide } from '../../../components/ImageFlow';
import kingtoad from './images/kingtoad.jpg';
import pennyman from './images/pennyman.jpg';
import creeps from './images/creeps.jpg';
import topsecretcrush from './images/topsecretcrush.jpg';
import burythehatchet from './images/burythehatchet.jpg';
import anathema from './images/anathema.jpg';
import panacea from './images/panacea.jpg';

export function Featured() {
  const films: IImageFlowSlide[] = [
    {
      title: 'King Toad',
      description:
        'Inhabitants of a small town learn redemption comes at a price. Drama/Action. Feature length. (R)',
      image: kingtoad,
    },
    {
      title: 'Penny Man',
      description:
        'Only an insane young man can handle saving the world. Science Fiction/Drama. Feature length. (R)',
      image: pennyman,
    },
    {
      title: 'Creeps',
      description:
        'A trio of teenagers decide to fight when monsters move into their town. Horror/Comedy. Feature length. (PG-13)',
      image: creeps,
    },
    {
      title: 'Top Secret Crush',
      description:
        'The world of high stakes espionage collides with ordinary people. Action/Comedy. Feature length. (PG-13)',
      image: topsecretcrush,
    },
    {
      title: 'Bury The Hatchet',
      description:
        'A wealthy family exposes their true selves to get their hands on a massive inheritance. Mystery/Comedy. Feature length. (PG-13)',
      image: burythehatchet,
    },
    {
      title: 'Anathema',
      description:
        'Are humans a curse? This short film collection portrays themes ranging from evil criminals to deadly diseases and revenge. Open your eyes and discover fear.',
      image: anathema,
    },
    {
      title: 'Panacea',
      description:
        'This huge compilation of stories has something for everyone. From the macabre to the bizarre; the humorous to dramatic. Find it all here on Panacea.',
      image: panacea,
    },
  ];

  return (
    <Div>
      <Title>Featured/Short Films</Title>
      <ImageFlow slides={films} />
    </Div>
  );
}

const Div = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const Films = styled.div`
  display: flex;
  justify-content: space-evenly;
`;
