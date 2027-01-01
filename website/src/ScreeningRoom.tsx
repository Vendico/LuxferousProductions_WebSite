import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Footer, Header } from './Chrome';
import { Filmstrip } from './Filmstrip';
import { Links } from './Links';
import { Link, replacePath } from './navigation';
import { addressIn, type Room } from './pages';
import type { Title } from './titles';
import { Videos } from './Videos';

/** Fewer posters than this would leave gaps at the end of a wide filmstrip. */
const MIN_REEL = 10;

/** Repeats a short list until the filmstrip has enough posters to loop. */
function reelOf(titles: Title[]) {
  const copies = Math.ceil(MIN_REEL / titles.length);
  return Array.from({ length: copies }, () => titles).flat();
}

/** Whether a poster can fill a 2:3 tile with only a sliver trimmed off. */
const fitsTile = ({ shape }: Title) => Math.abs(shape / (2 / 3) - 1) < 0.07;

interface Props {
  room: Room;
  /** The title in the address. Without one, the first is shown. */
  showing?: Title;
}

/** Slides the text in, piece by piece, whenever the title changes. */
function useEntrance(now: Title) {
  const copy = useRef<HTMLDivElement>(null);
  const last = useRef(now);

  useLayoutEffect(() => {
    if (last.current === now) return;
    last.current = now;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    [...copy.current!.children].forEach((piece, i) =>
      piece.animate(
        [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1 }],
        {
          duration: 400,
          delay: 80 + i * 45,
          easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
          fill: 'backwards',
        },
      ),
    );
  }, [now]);

  return copy;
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

  const copy = useEntrance(now);
  /** The address to announce: the last one the arrows or a drag brought. */
  const [stepped, setStepped] = useState<string>();

  const show = (position: number) => {
    setIndex(position);
    const address = addressIn(room, reel[position]);
    setStepped(address);
    replacePath(address);
  };
  const place = `${all.indexOf(now) + 1} of ${all.length}`;
  const step = (by: number) => show((index + by + reel.length) % reel.length);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      // The title stays put while a video is playing
      if (document.querySelector('dialog[open]')) return;
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <>
      <div className="room">
        <div className="stage" style={{ backgroundColor: now.color }}>
          <Backdrop titles={all} now={now} />
        </div>
        <Header />
        <main id="main-content" tabIndex={-1}>
          <div className="hero">
            {/* The name says which title is showing to those who land on a button */}
            <div
              className="controls"
              role="group"
              aria-label={`${now.name}, ${place}`}
            >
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
              <span className="count">{place}</span>
              {/* A link moves the focus to the heading, which says it already */}
              <span className="visually-hidden" role="status">
                {stepped === addressIn(room, now) && `${now.name}, ${place}`}
              </span>
            </div>
            <div ref={copy} className="copy">
              <h1 tabIndex={-1}>{now.name}</h1>
              {now.line && <p className="line">{now.line}</p>}
              <div className="details">
                <span>
                  <Details title={now} />
                </span>
                {now.links && <Links links={now.links} />}
              </div>
              {now.videos && (
                <Videos key={now.name} name={now.name} videos={now.videos} />
              )}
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
          </div>
          <div>
            {room.shelves.map(shelf => (
              <section
                key={shelf.name}
                className="shelf"
                aria-label={shelf.name}
              >
                <h2>{shelf.name}</h2>
                <ul>
                  {shelf.titles.map(title => (
                    <li key={title.name}>
                      <Link
                        href={addressIn(room, title)}
                        className={title === now ? 'showing' : undefined}
                      >
                        <span className="thumb">
                          {/* Fills the space beside posters of other shapes */}
                          <img
                            className="fill"
                            src={title.poster}
                            alt=""
                            loading="lazy"
                          />
                          <img
                            className={fitsTile(title) ? 'snug' : undefined}
                            src={title.poster}
                            alt=""
                            loading="lazy"
                          />
                        </span>
                        <span className="name">{title.name}</span>
                        {title.kind !== 'series' && (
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
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}

/**
 * A scene from the title, lit by its poster. Only the scenes on either side of
 * the current one are loaded ahead, because they're large.
 */
function Backdrop({ titles, now }: { titles: Title[]; now: Title }) {
  const at = titles.indexOf(now);
  const near = [-1, 0, 1].map(
    by => titles[(at + by + titles.length) % titles.length],
  );
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="glow">
        {titles.map(title => (
          <img
            key={title.name}
            src={title.poster}
            alt=""
            className={title === now ? 'lit' : undefined}
          />
        ))}
      </div>
      {titles.map(
        title =>
          title.scene &&
          near.includes(title) && (
            <img
              key={title.name}
              src={title.scene}
              alt=""
              className={title === now ? 'scene lit' : 'scene'}
            />
          ),
      )}
    </div>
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
