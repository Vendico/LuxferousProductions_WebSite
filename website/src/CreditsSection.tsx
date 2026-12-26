import type { Credits, Title } from './titles';

/** Crew and cast of one title, with a link to its IMDb page if there is one. */
export function CreditsSection({ title }: { title: Title }) {
  if (!title.credits) return null;
  const { crew, cast, imdb } = title.credits;
  return (
    <section className="credits" aria-label="Credits">
      {crew && (
        <div>
          <h2>Crew</h2>
          <People people={crew} />
        </div>
      )}
      <div>
        <h2>Cast</h2>
        <People people={cast} />
      </div>
      {imdb && (
        <p>
          <a href={imdb}>{title.name} on IMDb</a>
        </p>
      )}
    </section>
  );
}

function People({ people }: { people: Credits['cast'] }) {
  return (
    <ul>
      {people.map(({ name, role }) => (
        <li key={`${name} ${role}`}>
          <strong>{name}</strong>
          {role && <span>{role}</span>}
        </li>
      ))}
    </ul>
  );
}
