import { Link } from './navigation';

export function Header() {
  return (
    <header className="header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Link inMenu className="brand" href="/">
        <Logo />
        Luxferous Productions
      </Link>
      <nav aria-label="Main">
        {/* Events and About come back here once their pages exist */}
        <Link inMenu href="/films">
          Films
        </Link>
        <Link inMenu href="/web-series">
          Web series
        </Link>
        <Link inMenu href="/short-films">
          Short films
        </Link>
        <Link inMenu href="/clips">
          Clips
        </Link>
        <Link inMenu href="/music">
          Music
        </Link>
        <Link inMenu href="/vintage">
          Vintage
        </Link>
        <Link inMenu href="/awards">
          Awards
        </Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return <footer className="footer">© Luxferous Productions</footer>;
}

function Logo() {
  return (
    <svg aria-hidden="true" width="26" height="36" viewBox="0 0 1080 1500">
      <rect width="1080" height="1500" fill="#fff" />
      <path
        transform="translate(0,1500) scale(1,-1)"
        fill="#0d0c0e"
        d="M287 1040 c-2 -320 0 -372 13 -381 23 -15 200 -5 211 12 5 8 9 87 9 177 l0 162 213 -2 212 -3 0 -35 0 -35 -150 0 -150 0 -6 -30 c-4 -16 -7 -73 -7 -125 -2 -135 -4 -133 155 -129 l128 4 0 -35 0 -35 -125 4 c-111 3 -127 1 -140 -14 -12 -14 -16 -61 -20 -204 l-5 -186 -50 0 -50 0 -3 190 c-2 164 -5 192 -19 203 -12 8 -64 12 -172 12 l-156 0 2 403 c0 221 1 405 2 410 1 4 25 7 55 7 l54 0 -1 -370z"
      />
    </svg>
  );
}
