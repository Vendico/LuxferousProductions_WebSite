import { useEffect } from 'react';
import { Awards } from './Awards';
import { Footer, Header } from './Chrome';
import { GalleryPage } from './GalleryPage';
import { Link, useArrivals, usePath } from './navigation';
import { NOT_FOUND, places, summaryOf, type Place } from './pages';
import { ScreeningRoom } from './ScreeningRoom';

export function App() {
  const place = places.get(usePath());
  const title = place?.title ?? NOT_FOUND;

  const opened = places.get(useArrivals() ?? '');
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <>
      <Page place={place} />
      {/* Outside the page, because screen readers only notice new text in a
          place that was already there */}
      <p className="visually-hidden" role="status">
        {opened &&
          `${summaryOf(opened)} Press Enter again to skip to the content.`}
      </p>
    </>
  );
}

function Page({ place }: { place?: Place }) {
  if (!place) return <NotFound />;
  if (place.gallery) {
    // The key closes the player and starts afresh on another gallery
    return <GalleryPage key={place.title} gallery={place.gallery} />;
  }
  if (!place.room) return <Awards />;
  return <ScreeningRoom room={place.room} showing={place.showing} />;
}

function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="not-found" tabIndex={-1}>
        <h1 tabIndex={-1}>Page not found</h1>
        <p>There’s nothing at this address.</p>
        <p>
          <Link href="/">See all the titles</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
