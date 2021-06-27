/**
 * Asynchronously loads the component for Film
 */

import { lazyLoad } from 'utils/loadable';

export const Film = lazyLoad(
  () => import('./index'),
  module => module.Film,
);
