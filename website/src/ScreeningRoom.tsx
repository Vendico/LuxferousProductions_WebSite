import { useEffect, useMemo, useRef, useState } from 'react';
import { Footer, Header } from './Chrome';
import { Filmstrip } from './Filmstrip';
import { Links } from './Links';
import { Link, replacePath } from './navigation';
import { addressIn, type Room } from './pages';
import type { Title } from './titles';

/** Fewer posters than this would leave gaps at the end of a wide filmstrip. */
const MIN_REEL = 10;

/** Repeats a short list until the filmstrip has enough posters to loop. */
function reelOf(titles: Title[]) {
  const copies = Math.ceil(MIN_REEL / titles.length);
  return Array.from({ length: copies }, () => titles).flat();
}

interface Props {
  room: Room;
  /** The title in the address. Without one, the first is shown. */
  showing?: Title;
}

/** One title at a time in a looping filmstrip, with every title listed below. */
export function ScreeningRoom({ room, showing }: Props) {
  const all = useMemo(() => room.shelves.flatMap(s => s.titles), [room]);
  const reel = useMemo(() => reelOf(all), [all]);
  const now = showing ?? all[0];

  // The address decides which title is shown. The index only says which copy of
  // it is in front, so follow the address when the two differ: after a link,
  // the Back button or a change of page.
  const [storedIndex, setIndex] = useState(0);
  let index = storedIndex;
  if (reel[index] !== now) {
    index = reel.indexOf(now);
    setIndex(index);
  }

  const heading = useRef<HTMLHeadingElement>(null);

  const show = (position: number) => {
    setIndex(position);
    replacePath(addressIn(room, reel[position]));
  };
  const step = (by: number) => show((index + by + reel.length) % reel.length);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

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
            <div className="details">
              <span>
                <Details title={now} />
              </span>
              {now.links && <Links links={now.links} />}
            </div>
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
                {now.award.result} {now.award.honors.join(' and ')},{' '}
                {now.award.festival}
              </p>
            )}
          </div>
          <Filmstrip
            key={room.base}
            titles={reel}
            index={index}
            onSelect={show}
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
            <span className="count">
              {all.indexOf(now) + 1} of {all.length}
            </span>
          </div>
        </main>
      </div>
      {room.shelves.map(shelf => (
        <section key={shelf.name} className="shelf" aria-label={shelf.name}>
          <h2>{shelf.name}</h2>
          <ul>
            {shelf.titles.map(title => (
              <li key={title.name}>
                <Link
                  href={addressIn(room, title)}
                  className={title === now ? 'showing' : undefined}
                  onFollow={() =>
                    heading.current?.focus({ preventScroll: true })
                  }
                >
                  <span className="thumb">
                    <img src={title.poster} alt="" loading="lazy" />
                  </span>
                  <span className="name">{title.name}</span>
                  {!title.series && (
                    <span className="details">
                      <Details title={title} />
                    </span>
                  )}
                </Link>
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
