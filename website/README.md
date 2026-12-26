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
`shape` is the poster's width divided by its height, so change it when you
replace a poster (a test checks it). Each title's address comes from its name:
Penny Man is at `/films/penny-man`.
The poster also lights the page behind it and makes the title's link preview.
Each of a title's `videos` gets a button that plays it from YouTube. The first
button is the filled one.
Titles with an `award` also appear on the Awards page.

## Adding a page

Add its address to `src/pages.ts` and show it from `src/App.tsx`. The build makes
an HTML file for every address, because GitHub Pages only serves files.

## Link previews

The build also draws the picture that Facebook and others show when someone
shares a link, into `build/previews/` (see `pageFiles.ts`). Previews need the
site's full address, so change `SITE_URL` there when the domain changes.

## Publishing

The live site is the `main` branch of
[vendico.github.io](https://github.com/Vendico/vendico.github.io). Merging here
doesn't publish: copy the contents of `build/` to the root of that repository.
GitHub Pages can take about 10 minutes to show the change to people who have
visited recently.
