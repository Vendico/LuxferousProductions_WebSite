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
          // style={{
          //   backgroundImage: `url('${slide.image}')`,
          // }}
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
      opacity: 0.09;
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
    rotateY(calc(-30deg * var(--dir)));

  @media only screen and (min-width: 320px) and (orientation: portrait) {
    width: 255px;
    height: 430px;
    background-size: 225px 300px;
  }

  @media only screen and (min-width: 768px) and (orientation: portrait) {
    width: 300px;
    height: 540px;
    background-size: 300px 400px;
  }

  @media only screen and (min-width: 320px) and (orientation: landscape) {
    width: 130px;
    height: 215px;
    background-size: 130px 145px;
  }

  @media only screen and (min-width: 900px) and (orientation: landscape) {
    width: 300px;
    height: 495px;
    background-size: 300px 400px;
  }

  @media only screen and (min-width: 1366px) and (orientation: landscape) {
    width: 400px;
    height: 745px;
    background-size: 400px 575px;
  }
`;

const SlideContentInner = styled.div`
  transform-style: preserve-3d;
  transform: translateZ(2rem);
  transition: opacity 0.3s linear;
  text-shadow: 0 0.1rem 1rem #000;
  opacity: 0;
  height: auto;
  top: 405px;
  position: fixed;
  color: white;
  width: 290px;
  left: 5px;

  .slideTitle {
    font-size: 1.2rem;
  }

  .slideSubtitle,
  .slideTitle {
    word-break: keep-all;
    font-weight: normal;
    letter-spacing: 0.2ch;
    padding-right: 10px;
    text-transform: uppercase;
    margin: 0;
  }

  .slideSubtitle::before {
    content: '— ';
  }

  .slideDescription {
    margin: 0;
    font-size: 1rem;
    letter-spacing: 0.2ch;
  }

  @media only screen and (min-width: 320px) and (orientation: portrait) {
    flex-direction: column;
    height: auto;
    top: 305px;
    position: fixed;
    color: white;
    width: 230px;
    left: 15px;

    .slideTitle {
      font-size: 1rem;
    }

    .slideDescription {
      font-size: 0.8rem;
    }
  }

  @media only screen and (min-width: 768px) and (orientation: portrait) {
    top: 405px;
    width: 500px;
    left: -90px;

    .slideTitle {
      font-size: 1.2rem;
    }

    .slideDescription {
      font-size: 1rem;
    }
  }

  @media only screen and (min-width: 1024px) and (orientation: portrait) {
    width: 500px;
    left: -90px;
  }

  @media only screen and (min-width: 320px) and (orientation: landscape) {
    display: flex;
    height: 60px;
    left: -165px;
    position: relative;
    top: 70px;
    width: 500px;

    .slideTitle {
      font-size: 1rem;
    }

    .slideDescription {
      font-size: 0.75rem;
    }
  }

  @media only screen and (min-width: 667px) and (orientation: landscape) {
    left: -185px;
  }

  @media only screen and (min-width: 900px) and (orientation: landscape) {
    flex-direction: column;
    height: auto;
    left: -90px;
    position: fixed;
    top: 405px;
    width: 500px;
  }

  @media only screen and (min-width: 1366px) and (orientation: landscape) {
    top: 575px;
    width: 600px;

    .slideTitle {
      font-size: 2rem;
    }

    .slideDescription {
      font-size: 1.2rem;
    }
  }
`;

const SlideBackground = styled.div`
  position: fixed;
  top: 50px;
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

  /* Tablets/Phablets ----------- */
  @media only screen and (min-width: 320px) {
    top: 115px;
  }

  /* Tablets/Phablets ----------- */
  @media only screen and (min-width: 470px) {
    top: 85px;
  }

  /* Tablets/Phablets ----------- */
  @media only screen and (min-width: 768px) {
    top: 50px;
  }
`;
