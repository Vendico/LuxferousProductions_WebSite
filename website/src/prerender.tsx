import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { BuiltFor } from './navigation';

/**
 * The HTML of the page at an address. The build writes it into the page's file,
 * for search engines and people without JavaScript.
 */
export const renderAt = (path: string) =>
  renderToString(
    <StrictMode>
      <BuiltFor value={path}>
        <App />
      </BuiltFor>
    </StrictMode>,
    // React asks for the pictures ahead of time, but they come right after
  ).replace(/<link rel="preload"[^>]*>/g, '');

export * from './meta';
