import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Video } from './titles';

interface Props {
  /** The title's name. */
  name: string;
  videos: Video[];
}

/** Buttons that each play a video over the page. */
export function Videos({ name, videos }: Props) {
  const [playing, setPlaying] = useState<Video>();
  return (
    <div className="videos">
      {videos.map(video => (
        <button key={video.id} type="button" onClick={() => setPlaying(video)}>
          <svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18">
            <path d="M0 0l16 9-16 9z" fill="currentColor" />
          </svg>
          {video.label}
        </button>
      ))}
      {playing &&
        createPortal(
          <Player
            label={`${name}: ${playing.label}`}
            video={playing}
            onClose={() => setPlaying(undefined)}
          />,
          document.body,
        )}
    </div>
  );
}

interface PlayerProps {
  /** Says what's playing, for screen readers. */
  label: string;
  video: Pick<Video, 'id' | 'list' | 'then'>;
  /** The video is taller than it's wide. */
  upright?: boolean;
  onClose: () => void;
}

export function Player({ label, video, upright, onClose }: PlayerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current!.close();
  const list = video.list ? `&list=${video.list}` : '';
  const then = video.then ? `&playlist=${video.then.join()}` : '';

  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={upright ? 'player upright' : 'player'}
      aria-label={label}
      onClose={onClose}
      // Only a click outside the video lands on the dialog itself
      onClick={e => e.target === e.currentTarget && close()}
    >
      <div className="bar">
        {/* For when YouTube won't play the video on this site */}
        <a href={`https://www.youtube.com/watch?v=${video.id}${list}`}>
          Watch on YouTube
        </a>
        <button type="button" onClick={close}>
          Close
        </button>
      </div>
      {/* YouTube refuses to play (error 153) without a referrer */}
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0${list}${then}`}
        title={label}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </dialog>
  );
}
