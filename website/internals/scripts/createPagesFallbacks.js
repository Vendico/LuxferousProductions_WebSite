/**
 * GitHub Pages only serves files that exist, so opening a client-side route
 * directly would return its default 404 page. Copying index.html lets the app
 * load and route itself:
 *  - filmography.html is served for /filmography
 *  - 404.html is served for every other unknown address
 */
const fs = require('fs');
const path = require('path');

const buildDir = path.resolve(__dirname, '../../build');

['filmography.html', '404.html'].forEach(file => {
  fs.copyFileSync(path.join(buildDir, 'index.html'), path.join(buildDir, file));
});
