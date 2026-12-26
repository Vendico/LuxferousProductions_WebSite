import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { runnerImport } from 'vite';
import { defineConfig, type Plugin } from 'vitest/config';

const OUT_DIR = 'build';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * GitHub Pages only serves files that exist, so every address the app handles
 * needs its own copy of index.html. 404.html is served for all other addresses.
 */
function githubPagesFiles(): Plugin {
  return {
    name: 'github-pages-files',
    apply: 'build',
    async closeBundle() {
      const { module } =
        await runnerImport<typeof import('./src/pages')>('./src/pages.ts');
      const index = readFileSync(resolve(OUT_DIR, 'index.html'), 'utf8');
      const write = (file: string, html: string) => {
        const path = resolve(OUT_DIR, file);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, html);
      };

      write('404.html', index);
      for (const [path, { title, room, showing }] of module.places) {
        if (path === '/') continue;
        // Search engines and link previews read these without running the app
        let html = index.replace(
          /<title>.*<\/title>/,
          () => `<title>${escapeHtml(title)}</title>`,
        );
        if (showing) {
          const about =
            showing.line ?? `${showing.details} from Luxferous Productions.`;
          html = html
            .replace(
              /(property="og:title" content=")[^"]*/,
              (_, start) => start + escapeHtml(showing.name),
            )
            .replace(
              /(name="description"\s+content=|property="og:description" content=)"[^"]*"/g,
              (_, start) => `${start}"${escapeHtml(about)}"`,
            );
        }
        write(`${path.slice(1)}.html`, html);
        // A folder of titles must open too, if it's asked for before the file
        if (room?.base === path) write(`${path.slice(1)}/index.html`, html);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPagesFiles()],
  build: { outDir: OUT_DIR },
  test: { environment: 'jsdom', restoreMocks: true },
});
