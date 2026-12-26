import { Footer, Header } from './Chrome';
import { Home } from './Home';

const OLD_FILMOGRAPHY = '/filmogrophy';
const HOME_PATHS = ['/', '/filmography'];

function currentPath() {
  const path = window.location.pathname
    .replace(/(\/index)?\.html$/, '')
    .replace(/\/+$/, '');
  if (path === OLD_FILMOGRAPHY) {
    // Links to the old, misspelled address still work
    window.history.replaceState(
      null,
      '',
      '/filmography' + window.location.hash,
    );
    return '/filmography';
  }
  return path || '/';
}

export function App() {
  return HOME_PATHS.includes(currentPath()) ? <Home /> : <NotFound />;
}

function NotFound() {
  return (
    <>
      <Header />
      <main className="not-found">
        <h1>Page not found</h1>
        <p>There's nothing at this address.</p>
        <p>
          <a href="/">See the films and web series</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
