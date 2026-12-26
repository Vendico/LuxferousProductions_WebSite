import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface Props {
  /** The title's name. */
  name: string;
  /** The video's YouTube id. */
  video: string;
}

/** A button that plays the trailer over the page. */
export function Trailer({ name, video }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="play" onClick={() => setOpen(true)}>
        <svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18">
          <path d="M0 0l16 9-16 9z" fill="currentColor" />
        </svg>
        Watch trailer
      </button>
      {open &&
        createPortal(
          <Player name={name} video={video} onClose={() => setOpen(false)} />,
          document.body,
        )}
    </>
  );
}

function Player({ name, video, onClose }: Props & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current!.close();

  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="player"
      aria-label={`${name} trailer`}
      onClose={onClose}
      // Only a click outside the video lands on the dialog itself
      onClick={e => e.target === e.currentTarget && close()}
    >
      <div className="bar">
        {/* For when YouTube won't play the video on this site */}
        <a href={`https://www.youtube.com/watch?v=${video}`}>
          Watch on YouTube
        </a>
        <button type="button" onClick={close}>
          Close
        </button>
      </div>
      {/* YouTube refuses to play (error 153) without a referrer */}
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&playsinline=1&rel=0`}
        title={`${name} trailer`}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </dialog>
  );
}
