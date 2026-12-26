import { useEffect } from 'react';
import { Awards } from './Awards';
import { Footer, Header } from './Chrome';
import { Link, usePath } from './navigation';
import { NOT_FOUND, places } from './pages';
import { ScreeningRoom } from './ScreeningRoom';

export function App() {
  const place = places.get(usePath());
  const title = place?.title ?? NOT_FOUND;

  useEffect(() => {
    document.title = title;
  }, [title]);

  if (!place) return <NotFound />;
  if (!place.room) return <Awards />;
  return <ScreeningRoom room={place.room} showing={place.showing} />;
}

function NotFound() {
  return (
    <>
      <Header />
      <main className="not-found">
        <h1>Page not found</h1>
        <p>There’s nothing at this address.</p>
        <p>
          <Link href="/">See the films and web series</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
