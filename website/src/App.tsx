import { useEffect } from 'react';
import { Awards } from './Awards';
import { Footer, Header } from './Chrome';
import { Link, usePath } from './navigation';
import { ScreeningRoom, type Shelf } from './ScreeningRoom';
import { titles } from './titles';

interface Page {
  title: string;
  /** The films to show. The Awards page has none. */
  shelves?: Shelf[];
}

const SITE = 'Luxferous Productions';
const films: Shelf = { name: 'Films', titles: titles.filter(t => !t.series) };
const webSeries: Shelf = {
  name: 'Web series',
  titles: titles.filter(t => t.series),
};

const home: Page = {
  title: `${SITE}: films and web series`,
  shelves: [films, webSeries],
};

/** Each address here also needs a file in vite.config.ts. */
const pages: Record<string, Page | undefined> = {
  '/': home,
  '/films': { title: `Films - ${SITE}`, shelves: [films] },
  '/web-series': { title: `Web series - ${SITE}`, shelves: [webSeries] },
  '/awards': { title: `Awards - ${SITE}` },
  // Older addresses that people may still have
  '/filmography': home,
  '/filmogrophy': home,
};

export function App() {
  const path = usePath();
  const page = pages[path];
  const title = page?.title ?? `Page not found - ${SITE}`;

  useEffect(() => {
    document.title = title;
  }, [title]);

  if (!page) return <NotFound />;
  return page.shelves ? <ScreeningRoom shelves={page.shelves} /> : <Awards />;
}

function NotFound() {
  return (
    <>
      <Header />
      <main className="not-found">
        <h1>Page not found</h1>
        <p>There's nothing at this address.</p>
        <p>
          <Link href="/">See the films and web series</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
