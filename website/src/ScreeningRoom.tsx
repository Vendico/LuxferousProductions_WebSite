import { useMemo, useRef, useState } from 'react';
import { Footer, Header } from './Chrome';
import { Filmstrip } from './Filmstrip';
import type { Title } from './titles';

export interface Shelf {
  name: string;
  titles: Title[];
}

/** Fewer posters than this would leave gaps at the end of a wide filmstrip. */
const MIN_REEL = 10;

/** Repeats a short list until the filmstrip has enough posters to loop. */
function reelOf(titles: Title[]) {
  const copies = Math.ceil(MIN_REEL / titles.length);
  return Array.from({ length: copies }, () => titles).flat();
}

/** One title at a time in a looping filmstrip, with every title listed below. */
export function ScreeningRoom({ shelves }: { shelves: Shelf[] }) {
  const reel = useMemo(() => reelOf(shelves.flatMap(s => s.titles)), [shelves]);
  const [index, setIndex] = useState(0);

  // Another page starts on its first title. The header stays in place, so the
  // menu keeps keyboard focus and the background fades to its new colour.
  const [shownShelves, setShownShelves] = useState(shelves);
  if (shownShelves !== shelves) {
    setShownShelves(shelves);
    setIndex(0);
  }

  const heading = useRef<HTMLHeadingElement>(null);
  const now = reel[index % reel.length];

  const step = (by: number) =>
    setIndex(i => (i + by + reel.length) % reel.length);

  const showFromGrid = (title: Title) => {
    setIndex(reel.indexOf(title));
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
            {now.credits && (
              <ul className="credits">
                {Object.entries(now.credits).map(([name, roles]) => (
                  <li key={name}>
                    <strong>{name}</strong> {roles}
                  </li>
                ))}
              </ul>
            )}
            {now.award && (
              <p className="award">
                {now.award.honors.join(' and ')}, {now.award.festival}
              </p>
            )}
          </div>
          <Filmstrip
            key={shelves.map(s => s.name).join()}
            titles={reel}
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
      {shelves.map(shelf => (
        <section key={shelf.name} className="shelf" aria-label={shelf.name}>
          <h2>{shelf.name}</h2>
          <ul>
            {shelf.titles.map(title => (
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
