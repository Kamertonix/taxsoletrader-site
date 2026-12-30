import { ireland } from './ireland';
import type { CountryCode, CountryContent } from './types';

/** The UK pages are written by hand under app/, so it is not here. */
export const countryContent: Partial<Record<CountryCode, CountryContent>> = {
  ie: ireland,
};
