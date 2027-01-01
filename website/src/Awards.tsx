import { Footer, Header } from './Chrome';
import { Links } from './Links';
import { Link } from './navigation';
import { addressOf } from './pages';
import { titles } from './titles';

/** Every title that has an award, in filmstrip order. */
export function Awards() {
  return (
    <>
      <Header />
      <main id="main-content" className="awards" tabIndex={-1}>
        <h1>Awards</h1>
        <ul>
          {titles.map(title => {
            const { name, award, poster, color, links = [] } = title;
            if (!award) return null;
            return (
              <li
                key={name}
                className="entry"
                style={{ backgroundColor: color }}
              >
                {/* The name beside it is the same link */}
                <Link href={addressOf(title)} tabIndex={-1} aria-hidden="true">
                  <img src={poster} alt="" />
                </Link>
                <div>
                  <h2>
                    <Link href={addressOf(title)}>{name}</Link>
                  </h2>
                  <ul className="honors">
                    {award.honors.map(honor => (
                      <li key={honor}>
                        {award.result} {honor}
                      </li>
                    ))}
                  </ul>
                  <p className="festival">{award.festival}</p>
                  <Links links={[...(award.proof ?? []), ...links]} />
                </div>
              </li>
            );
          })}
        </ul>
      </main>
      <Footer />
    </>
  );
}
