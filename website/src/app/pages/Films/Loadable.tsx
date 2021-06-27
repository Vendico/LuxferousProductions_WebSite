/**
 * Asynchronously loads the component for Films
 */

import { lazyLoad } from 'utils/loadable';

export const Films = lazyLoad(
  () => import('./index'),
  module => module.Films,
);
