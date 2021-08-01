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
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut pharetra sit amet aliquam id diam maecenas ultricies.',
      image: kingtoad,
    },
    {
      title: 'Penny Man',
      description:
        'Risus viverra adipiscing at in tellus. Laoreet id donec ultrices tincidunt. Diam maecenas ultricies mi eget mauris pharetra et.',
      image: pennyman,
    },
    {
      title: 'Creeps',
      description:
        'Elit eget gravida cum sociis natoque penatibus et. In mollis nunc sed id semper risus in hendrerit gravida.',
      image: creeps,
    },
    {
      title: 'Top Secret Crush',
      description:
        'Nascetur ridiculus mus mauris vitae ultricies. Posuere morbi leo urna molestie at.',
      image: topsecretcrush,
    },
    {
      title: 'Bury The Hatchet',
      description:
        'Lacus viverra vitae congue eu consequat ac felis. Id nibh tortor id aliquet lectus proin.',
      image: burythehatchet,
    },
    {
      title: 'Anathema',
      description:
        'Lacus viverra vitae congue eu consequat ac felis. Id nibh tortor id aliquet lectus proin.',
      image: anathema,
    },
    {
      title: 'Panacea',
      description:
        'Lacus viverra vitae congue eu consequat ac felis. Id nibh tortor id aliquet lectus proin.',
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
