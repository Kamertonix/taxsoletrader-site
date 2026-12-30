import type { CountryCode, CountryPage } from './types';

export type Country = {
  code: CountryCode;
  name: string;
  short: string;
  /** Start of the address. The UK keeps its old addresses, which the app
   *  stores and search engines already use. */
  base: '' | `/${string}`;
  /** In the country menu. */
  visible: boolean;
  /** False: "Coming soon", and search engines are asked not to list it. */
  launched: boolean;
};

/**
 * To add a country (for example Australia):
 *  1. add its code to CountryCode in types.ts and a line here;
 *  2. copy content/ireland.ts to content/<country>.ts, rewrite it, and
 *     add it to content/index.ts;
 *  3. draw its flag in components/Flag.tsx.
 * The menu, the pages and the sitemap follow from this list.
 */
export const countries: Country[] = [
  { code: 'uk', name: 'United Kingdom', short: 'UK', base: '', visible: true, launched: true },
  { code: 'ie', name: 'Ireland', short: 'IE', base: '/ireland', visible: true, launched: false },
];

export const uk = countries[0];

export function countryByBase(segment: string): Country | undefined {
  return countries.find((c) => c.base === `/${segment}`);
}

/** Address of a page in a country ('' is its home page). */
export function pageHref(country: Country, page: CountryPage | '' = ''): string {
  return `${country.base}${page ? `/${page}` : ''}` || '/';
}

/** The same page in another country, or its home page if it has none. */
export function samePage(target: Country, pathname: string, pages: readonly string[]): string {
  const from = countries.find((c) => c.base && (pathname === c.base || pathname.startsWith(`${c.base}/`)));
  const page = pathname.slice(from?.base.length ?? 0).replace(/^\/|\/$/g, '');
  return pages.includes(page) ? pageHref(target, page as CountryPage) : pageHref(target);
}
