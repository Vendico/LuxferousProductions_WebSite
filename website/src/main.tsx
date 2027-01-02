import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/wdth.css';
import './styles.css';
import { App } from './App';
import { currentPath } from './navigation';
import { places } from './pages';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The build has drawn the page already, so only bring it to life. Unknown
// addresses share one file, which can't match them all, and `npm start` has none
if (root.hasChildNodes() && places.has(currentPath())) hydrateRoot(root, app);
else createRoot(root).render(app);
