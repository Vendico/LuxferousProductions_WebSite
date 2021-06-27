/**
 *
 * Slide
 *
 */
import * as React from 'react';
import styled from 'styled-components/macro';

export function Slide({ slide, offset }) {
  const active = offset === 0 ? true : false;
  const ref = React.createRef<HTMLDivElement>();

  const [rect, setRect] = React.useState(ref.current?.getBoundingClientRect());

  const handleMouseMove = e => {
    if (!rect || !ref.current) {
      return;
    }

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    ref.current.style.setProperty('--px', px.toString());
    ref.current.style.setProperty('--py', py.toString());
  };

  React.useEffect(() => {
    if (!ref || !ref.current || !active) {
      return;
    }

    setRect(ref.current.getBoundingClientRect());

    ref.current.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (!ref || !ref.current) {
        return;
      }

      ref.current.removeEventListener('mousemove', handleMouseMove);
    };
  }, [active]);

  return (
    <>
      <SlideItem
        ref={ref}
        className={`slide${active ? ' active' : ''}`}
        data-active={active}
        style={{
          ['--offset' as any]: offset,
          ['--dir' as any]: offset === 0 ? 0 : offset > 0 ? 1 : -1,
        }}
      >
        <SlideBackground
          className="slideBackground"
          style={{
            backgroundImage: `url('${slide.image}')`,
          }}
        />
        <SlideContent
          className="slideContent"
          style={{
            backgroundImage: `url('${slide.image}')`,
          }}
        >
          <SlideContentInner className="slideContentInner">
            <h2 className="slideTitle">{slide.title}</h2>
            {/* <h3 className="slideSubtitle">{slide.subtitle}</h3> */}
            <p className="slideDescription">{slide.description}</p>
          </SlideContentInner>
        </SlideContent>
      </SlideItem>
    </>
  );
}

const SlideItem = styled.div`
  --offset: offset;
  --dir: offset === 0 ? 0 : offset > 0 ? 1 : -1;


  &.active {
    z-index: 1;
    pointer-events: auto;
  
    .slideBackground {
      opacity: 0.02;
      transform: none;
    }
  
    .slideContentInner {
      opacity: 1;
    }
  
    .slideContent {
      --x: calc(var(--px) - 0.5);
      --y: calc(var(--py) - 0.5);
      opacity: 1;
  
      transform: perspective(1000px);
  
      &:hover {
        transition: none;
        transform: perspective(1000px) rotateY(calc(var(--x) * 45deg))
          rotateX(calc(var(--y) * -45deg));
      }
    }
  }
}  
`;

const SlideContent = styled.div`
  width: 300px;
  height: 600px;
  background-size: 300px 400px;
  background-position: top center;
  background-repeat: no-repeat;
  transition: transform 0.5s ease-in-out;
  opacity: 0.7;

  display: grid;
  align-content: center;

  transform-style: preserve-3d;
  transform: perspective(1000px) translateX(calc(100% * var(--offset)))
    rotateY(calc(-45deg * var(--dir)));
`;

const SlideContentInner = styled.div`
  transform-style: preserve-3d;
  transform: translateZ(2rem);
  transition: opacity 0.3s linear;
  text-shadow: 0 0.1rem 1rem #000;
  opacity: 0;
  top: 405px;
  position: fixed;
  color: white;
  width: 290px;
  left: 10px;

  .slideSubtitle,
  .slideTitle {
    font-size: 2rem;
    font-weight: normal;
    letter-spacing: 0.2ch;
    text-transform: uppercase;
    margin: 0;
  }

  .slideSubtitle::before {
    content: '— ';
  }

  .slideDescription {
    margin: 0;
    font-size: 0.8rem;
    letter-spacing: 0.2ch;
  }
`;

const SlideBackground = styled.div`
  position: fixed;
  top: 60px;
  left: -10%;
  right: -10%;
  bottom: 0;
  background-size: cover;
  background-position: center center;
  z-index: -1;
  opacity: 0;
  transition: opacity 0.3s linear, transform 0.3s ease-in-out;
  pointer-events: none;

  transform: translateX(calc(10% * var(--dir)));
`;
