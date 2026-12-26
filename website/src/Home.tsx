import { useEffect, useRef, useState } from 'react';
import { Footer, Header } from './Chrome';
import { Filmstrip } from './Filmstrip';
import { titles, type Title } from './titles';

const sections = [
  { id: 'films', name: 'Films', items: titles.filter(t => !t.series) },
  { id: 'series', name: 'Web series', items: titles.filter(t => t.series) },
];

export function Home() {
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const now = titles[index];

  // The browser looks for #films or #series before React has drawn them
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  const step = (by: number) =>
    setIndex(i => (i + by + titles.length) % titles.length);

  const showFromGrid = (title: Title) => {
    setIndex(titles.indexOf(title));
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="stage" style={{ backgroundColor: now.color }}>
        <Header />
        <main className="hero">
          <div className="copy" aria-live="polite">
            <h1 ref={heading} tabIndex={-1}>
              {now.name}
            </h1>
            {now.line && <p className="line">{now.line}</p>}
            <p className="details">
              <Details title={now} />
            </p>
            {now.description && <p>{now.description}</p>}
            {now.award && <p className="award">{now.award}</p>}
          </div>
          <Filmstrip
            titles={titles}
            index={index}
            onSelect={setIndex}
            onStep={step}
          />
          <div className="controls">
            <Arrow
              label="Previous title"
              path="M15 4l-8 8 8 8"
              onClick={() => step(-1)}
            />
            <Arrow
              label="Next title"
              path="M9 4l8 8-8 8"
              onClick={() => step(1)}
            />
          </div>
        </main>
      </div>
      {sections.map(section => (
        <section key={section.id} id={section.id} className="shelf">
          <h2>{section.name}</h2>
          <ul>
            {section.items.map(title => (
              <li key={title.name}>
                <button type="button" onClick={() => showFromGrid(title)}>
                  <span className="thumb">
                    <img src={title.poster} alt="" loading="lazy" />
                  </span>
                  <span className="name">{title.name}</span>
                  <span className="details">
                    <Details title={title} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Footer />
    </>
  );
}

function Details({ title }: { title: Title }) {
  if (!title.rating) return title.details;
  return (
    <>
      {title.details}, <span className="rating">{title.rating}</span>
    </>
  );
}

function Arrow(props: { label: string; path: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={props.label} onClick={props.onClick}>
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d={props.path} />
      </svg>
    </button>
  );
}
