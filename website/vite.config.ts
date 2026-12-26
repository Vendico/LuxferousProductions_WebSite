import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vitest/config';

const OUT_DIR = 'build';

/**
 * GitHub Pages only serves files that exist, so every address the app handles
 * needs its own copy of index.html. 404.html is served for all other addresses.
 */
function githubPagesFallbacks(): Plugin {
  return {
    name: 'github-pages-fallbacks',
    apply: 'build',
    closeBundle() {
      for (const file of [
        'films.html',
        'web-series.html',
        'awards.html',
        'filmography.html',
        'filmogrophy.html',
        '404.html',
      ]) {
        copyFileSync(resolve(OUT_DIR, 'index.html'), resolve(OUT_DIR, file));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPagesFallbacks()],
  build: { outDir: OUT_DIR },
  test: { environment: 'jsdom', restoreMocks: true },
});
