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
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut pharetra sit amet aliquam id diam maecenas ultricies.',
      image: devilscircus,
    },
    // {
    // title: 'Stranger',
    // description:
    //   'Risus viverra adipiscing at in tellus. Laoreet id donec ultrices tincidunt. Diam maecenas ultricies mi eget mauris pharetra et.',
    //   image: kingtoad,
    // },
    {
      title: 'Cobalt Blue',
      description:
        'Elit eget gravida cum sociis natoque penatibus et. In mollis nunc sed id semper risus in hendrerit gravida.',
      image: cobaltblue,
    },
    {
      title: 'Grande Mal',
      description:
        'Nascetur ridiculus mus mauris vitae ultricies. Posuere morbi leo urna molestie at.',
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
