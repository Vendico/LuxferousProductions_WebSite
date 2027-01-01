import type { PageLink } from './titles';

/** Links to a title's pages on other sites. */
export function Links({ links }: { links: PageLink[] }) {
  return (
    <p className="links">
      {links.map(({ label, spoken, url }) => (
        <a key={url} href={url} aria-label={spoken}>
          {label}
        </a>
      ))}
    </p>
  );
}
