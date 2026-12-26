# Luxferous Productions website

React, TypeScript and [Vite](https://vite.dev). Needs Node 22.12 or later.

```sh
npm ci
npm start        # develop at http://localhost:5173
npm test
npm run build    # type-check, then build into build/
npm run preview  # serve build/ locally
```

## Changing the films

Everything about each title (name, description, tagline, award, background
colour) is in `src/titles.ts`, in filmstrip order. Posters are in
`src/posters/`. A new title needs a poster there and an entry in the list.
Titles with an `award` also appear on the Awards page.

## Publishing

The live site is the `main` branch of
[vendico.github.io](https://github.com/Vendico/vendico.github.io). Merging here
doesn't publish: copy the contents of `build/` to the root of that repository.
GitHub Pages can take about 10 minutes to show the change to people who have
visited recently.
