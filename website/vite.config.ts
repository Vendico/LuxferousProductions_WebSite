import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { pageFiles } from './pageFiles.ts';

export default defineConfig({
  plugins: [react(), pageFiles()],
  build: { outDir: 'build' },
  test: { environment: 'jsdom', restoreMocks: true },
});
