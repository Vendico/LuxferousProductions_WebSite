import { Footer, Header } from './Chrome';
import { titles } from './titles';

/** Every title that has an award, in filmstrip order. */
export function Awards() {
  return (
    <>
      <Header />
      <main className="awards">
        <h1>Awards</h1>
        <ul>
          {titles.map(
            ({ name, award, poster, color }) =>
              award && (
                <li
                  key={name}
                  className="entry"
                  style={{ backgroundColor: color }}
                >
                  <img src={poster} alt="" />
                  <div>
                    <h2>{name}</h2>
                    <ul className="honors">
                      {award.honors.map(honor => (
                        <li key={honor}>{honor}</li>
                      ))}
                    </ul>
                    <p className="festival">{award.festival}</p>
                    {award.links && (
                      <p className="links">
                        {award.links.map(({ label, url }) => (
                          <a key={url} href={url}>
                            {label}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              ),
          )}
        </ul>
      </main>
      <Footer />
    </>
  );
}
