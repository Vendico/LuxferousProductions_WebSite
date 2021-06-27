/**
 * Asynchronously loads the component for Filmogrophy
 */

import { lazyLoad } from 'utils/loadable';

export const Filmogrophy = lazyLoad(
  () => import('./index'),
  module => module.Filmogrophy,
);
