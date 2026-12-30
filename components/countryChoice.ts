import type { CountryCode } from '@/content/types';

const key = 'tst-country';

/** Remembered in this browser only. Storage can be blocked: then the
 *  visitor is simply asked again. */
export function readCountry(): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveCountry(code: CountryCode) {
  try {
    window.localStorage.setItem(key, code);
  } catch {}
}
