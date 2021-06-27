/**
 *
 * WebSeries
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';
import { ImageFlow, IImageFlowSlide } from '../../../components/ImageFlow';
import { Title } from '../../../components/elements/Title';

interface Props {}

export function WebSeries(props: Props) {
  const films: IImageFlowSlide[] = [
    {
      title: "Devil's Circus",
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut pharetra sit amet aliquam id diam maecenas ultricies.',
      image:
        'https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=800&fit=max&ixid=eyJhcHBfaWQiOjE0NTg5fQ',
    },
    {
      title: 'Stranger',
      description:
        'Risus viverra adipiscing at in tellus. Laoreet id donec ultrices tincidunt. Diam maecenas ultricies mi eget mauris pharetra et.',
      image:
        'https://images.unsplash.com/photo-1581836499506-4a660b39478a?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=800&fit=max&ixid=eyJhcHBfaWQiOjE0NTg5fQ',
    },
    {
      title: 'Cobalt Blue',
      description:
        'Elit eget gravida cum sociis natoque penatibus et. In mollis nunc sed id semper risus in hendrerit gravida.',
      image:
        'https://images.unsplash.com/photo-1566522650166-bd8b3e3a2b4b?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=800&fit=max&ixid=eyJhcHBfaWQiOjE0NTg5fQ',
    },
    {
      title: 'Grande Mal',
      description:
        'Nascetur ridiculus mus mauris vitae ultricies. Posuere morbi leo urna molestie at.',
      image:
        'https://images.unsplash.com/flagged/photo-1564918031455-72f4e35ba7a6?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=800&fit=max&ixid=eyJhcHBfaWQiOjE0NTg5fQ',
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
