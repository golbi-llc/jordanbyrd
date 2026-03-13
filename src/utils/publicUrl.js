/**
 * Returns the public base path for asset URLs so one build works on:
 * - localhost (npm start)
 * - jordanbyrd.com (root)
 * - GitHub Pages (/jordanbyrd_operations)
 */
export function getPublicUrl() {
  if (typeof window === 'undefined') return '';
  if (window.location.pathname.startsWith('/jordanbyrd_operations')) return '/jordanbyrd_operations';
  return '';
}
