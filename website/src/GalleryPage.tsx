import { useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Footer, Header } from './Chrome';
import type { Clip, Gallery } from './galleries';
import { Player } from './Videos';

/** Stills in a grid. Each plays its video over the page. */
export function GalleryPage({ gallery }: { gallery: Gallery }) {
  const [playing, setPlaying] = useState<Clip>();
  return (
    <div
      className="tinted"
      style={{ '--tint': gallery.color } as CSSProperties}
    >
      <Header />
      <main
        id="main-content"
        className={gallery.upright ? 'gallery upright' : 'gallery'}
        tabIndex={-1}
      >
        <h1 tabIndex={-1}>{gallery.name}</h1>
        <p>{gallery.intro}</p>
        <ul>
          {gallery.clips.map(clip => (
            <li key={clip.id}>
              <button type="button" onClick={() => setPlaying(clip)}>
                <span className="still">
                  <img src={clip.still} alt="" loading="lazy" />
                  <svg
                    aria-hidden="true"
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                  >
                    <circle cx="28" cy="28" r="28" />
                    <path d="M22 17l18 11-18 11z" fill="#fff" />
                  </svg>
                </span>
                <span className="name">{clip.name}</span>
                {clip.details && (
                  <span className="details">{clip.details}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
      {playing &&
        createPortal(
          <Player
            label={playing.name}
            video={playing}
            upright={gallery.upright}
            onClose={() => setPlaying(undefined)}
          />,
          document.body,
        )}
    </div>
  );
}
