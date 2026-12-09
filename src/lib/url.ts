import { SITE } from '../consts';

/** Absolute canonical URL for a path: no `.html`, no `/index`, no trailing slash (except root). */
export function canonicalUrl(pathname: string): string {
  let path = pathname.replace(/\.html$/, '').replace(/\/index$/, '');
  if (path.length > 1) path = path.replace(/\/$/, '');
  return new URL(path || '/', SITE.url).href;
}

export const absoluteUrl = (pathOrUrl: string): string => new URL(pathOrUrl, SITE.url).href;
