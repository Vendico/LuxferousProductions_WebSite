/**
 *
 * WebSeries
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';
import { ImageFlow, IImageFlowSlide } from '../../../components/ImageFlow';
import { Title } from '../../../components/elements/Title';
import barbarians from './images/barbarians.jpg';
import cobaltblue from './images/cobaltblue.jpg';
import devilscircus from './images/devilscircus.jpg';
import grandemal from './images/grandemal.jpg';
import stranger from './images/grandemal.jpg';

interface Props {}

export function WebSeries(props: Props) {
  const films: IImageFlowSlide[] = [
    {
      title: 'Barbarians',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut pharetra sit amet aliquam id diam maecenas ultricies.',
      image: barbarians,
    },
    {
      title: "Devil's Circus",
      description:
        "Devil's Circus follows three murderers from childhood trauma to adulthood. A life of death forges them into cold hearted killers as they go on a rampage of home invasions, robbery, and brutality. Local law enforcement and the FBI attempt to track and capture the fiends, but always seem to be one step behind. Devil's Circus won Best Dramatic Series, and Best Director of a Dramatic Series at the 2014 LA Webfest.",
      image: devilscircus,
    },
    {
      title: 'Stranger',
      description:
        'When an introverted slave to routine meets Charlie Boone, his life is turned upside down. Charlie uses insane methods to pull this introvert out of his shell and live life to its fullest. If course, this will probably include breaking the law.',
      image: stranger,
    },
    {
      title: 'Cobalt Blue',
      description:
        'Jackson Hobbs is a private investigator who works by the codes set forth by characters such as Magnum P.I. and Simon & Simon. Join him and his unhinged partner as they take on whatever mysterious case they can get their hands on.',
      image: cobaltblue,
    },
    {
      title: 'Grande Mal',
      description:
        'Who am I? Pay attention to every clue as an amnesiac tried to discover his true identity and the odd cast of characters he meets along the way.',
      image: grandemal,
    },
  ];

  return (
    <Div>
      <Title>Web Series</Title>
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
