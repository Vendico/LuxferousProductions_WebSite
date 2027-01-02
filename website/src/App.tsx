import { useEffect } from 'react';
import { Awards } from './Awards';
import { Footer, Header } from './Chrome';
import { GalleryPage } from './GalleryPage';
import { Link, useArrivals, usePath } from './navigation';
import { NOT_FOUND, places, summaryOf, addressOf, type Place } from './pages';
import { ScreeningRoom } from './ScreeningRoom';

export function App() {
  const place = places.get(usePath());
  const title = place?.title ?? NOT_FOUND;

  const opened = places.get(useArrivals() ?? '');
  useEffect(() => {
    document.title = title;
    setPageMeta(place);
  }, [title, place]);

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

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function setPageMeta(place?: Place) {
  const showing = place?.showing;
  const about =
    showing?.line ??
    showing?.details ??
    place?.gallery?.intro ??
    (place ? 'Films, shorts and web series.' : 'Page not found.');

  setMeta('name', 'description', about);
  setMeta('property', 'og:title', showing?.name ?? place?.title ?? 'Page not found');
  setMeta('property', 'og:description', about);
  setMeta('name', 'twitter:title', showing?.name ?? place?.title ?? 'Page not found');
  setMeta('name', 'twitter:description', about);

  let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!robots) {
    robots = document.createElement('meta');
    robots.name = 'robots';
    document.head.appendChild(robots);
  }
  robots.content = place
    ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    : 'noindex, follow';

  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    const path = showing
      ? addressOf(showing)
      : place?.room?.base === '/titles'
        ? '/'
        : window.location.pathname;
    canonical.href = `https://vendico.github.io${path}`;
  }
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
