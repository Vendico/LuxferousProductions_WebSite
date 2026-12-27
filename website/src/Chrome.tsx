import { Link } from './navigation';

export function Header() {
  return (
    <header className="header">
      <Link className="brand" href="/">
        <Logo />
        Luxferous Productions
      </Link>
      <nav aria-label="Main">
        {/* Events and About come back here once their pages exist */}
        <Link href="/films">Films</Link>
        <Link href="/web-series">Web series</Link>
        <Link href="/short-films">Short films</Link>
        <Link href="/clips">Clips</Link>
        <Link href="/music">Music</Link>
        <Link href="/vintage">Vintage</Link>
        <Link href="/awards">Awards</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return <footer className="footer">© Luxferous Productions</footer>;
}

/** The LF is also in public/favicon.ico and public/lp.png, white on black. */
function Logo() {
  return (
    <svg aria-hidden="true" width="29" height="40" viewBox="0 0 1080 1500">
      <defs>
        <radialGradient id="logo-light" cx="0.5" cy="0.42" r="0.75">
          <stop offset="0.5" stopColor="#fff" />
          <stop offset="1" stopColor="#f6e6c8" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1500" rx="60" fill="url(#logo-light)" />
      <path
        fill="#0d0c0e"
        d="M155 137H267V887H500V537H925V612H612V887H895V957H612V1362H500V957H155Z"
      />
    </svg>
  );
}
