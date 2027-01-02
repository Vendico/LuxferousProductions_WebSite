# Luxferous Productions website

The website of Luxferous Productions, the film company of Brent Jones and Joel
Rook. It shows their films, short films, web series and music videos, with
trailers, full films, episodes and awards.

**Live site:** <https://vendico.github.io>

Built with React, TypeScript and [Vite](https://vite.dev).

## Who built it

- **2021 to 2023: [Vendico](https://github.com/Vendico)** built the first
  version, with its image slider and film-strip border. It started from the
  [React Boilerplate template for Create React App](https://github.com/react-boilerplate/react-boilerplate-cra-template)
  (MIT, © 2019 Maximilian Stoiber). That version's slider was adapted from
  [3D Cover Flow in React!](https://codepen.io/team/keyframers/pen/rNxmVZN) by
  David Khourshid and Stephen Shaw (@keyframers). The current site doesn't use
  any of that code.
- **December 2026: [Claude](https://claude.com/claude-code)**, Anthropic's AI
  model, designed and coded the current version, which replaced the earlier
  code. Vendico chose the design direction and what to build, and supplied
  information about the films. The filmstrip carries on the idea of the first
  version. Claude's commits are marked as such, and the pull requests were
  merged from Vendico's GitHub account.

The first version is still in the history:
[browse it as it was in July 2023](https://github.com/Vendico/LuxferousProductions_WebSite/tree/916be8a/website).

## Running it

You need Node 22.12 or later. Everything is in the `website` folder:

```sh
cd website
npm ci
npm start        # develop at http://localhost:5173
npm test
npm run build    # type-check, then build into build/
npm run preview  # serve build/ locally
```

File paths below are inside `website/`.

GitHub builds the site and runs the tests on every pull request
(`.github/workflows/ci.yml`, at the top of the repository).

## Changing the films

Everything about each title (name, description, tagline, award, background
colour) is in `src/titles.ts`, in filmstrip order. Posters are in
`src/posters/`. A new title needs a poster there and an entry in the list.
`shape` is the poster's width divided by its height, so change it when you
replace a poster (a test checks it). Each title's address comes from its name:
Penny Man is at `/films/penny-man`.
The poster also makes the title's link preview.
A title's `scene` is a picture from its video that fills the page behind it, in
`src/scenes/` (1280 pixels wide). Without one, the poster lights the page
instead.
Each of a title's `videos` gets a button that plays it from YouTube. The first
button is the filled one.
Titles with an `award` also appear on the Awards page.

## Changing the Clips, Music and Vintage pages

Their videos are in `src/galleries.ts`, each with a picture in
`src/stills/`: 16:9, or 9:16 for the upright videos on the Clips page.

## Adding a page

Add its address to `src/pages.ts` and show it from `src/App.tsx`. The build makes
an HTML file for every address, because GitHub Pages only serves files. Each file
already holds the page's text, for search engines and people without JavaScript,
and the app takes over once it loads. So a page's first drawing can't depend on
the browser, such as its window size or the time.

## Link previews and search engines

The build also draws the picture that Facebook and others show when someone
shares a link, into `build/previews/` (see `pageFiles.ts`). Previews need the
site's full address, so change `SITE_URL` in `src/site.ts` when the domain
changes.

Each page's title, description and other tags come from `src/meta.ts`. The build
writes them into the page's file, along with `sitemap.xml`, and the app updates
them as people move around the site.

## Publishing

The live site is the `main` branch of
[vendico.github.io](https://github.com/Vendico/vendico.github.io). Merging here
doesn't publish: copy the contents of `build/` to the root of that repository.
GitHub Pages can take about 10 minutes to show the change to people who have
visited recently.

## License

The code is under the [MIT License](LICENSE), so you're free to reuse it.

The license doesn't cover the posters and other pictures, the logo, the film
descriptions and taglines, or the videos. Those belong to Luxferous Productions
or their respective owners, so please don't reuse them without permission.

The [Archivo](https://fontsource.org/fonts/archivo) font is under the SIL Open
Font License, and the work credited above keeps its own license.
