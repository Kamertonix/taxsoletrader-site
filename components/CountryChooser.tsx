'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { countries, pageHref, uk, type Country } from '@/content/countries';
import { readCountry, saveCountry } from './countryChoice';
import { Flag } from './Flag';

/**
 * On the front page only. First visit: asks for the country. Later
 * visits: opens the country chosen before.
 */
export function CountryChooser() {
  const [ask, setAsk] = useState(false);
  const router = useRouter();
  const shown = countries.filter((c) => c.visible);

  useEffect(() => {
    const saved = readCountry();
    const country = countries.find((c) => c.code === saved && c.visible);
    if (country && country.code !== uk.code) {
      router.replace(pageHref(country));
      return;
    }
    if (country) return;
    const timer = window.setTimeout(() => setAsk(true), 0);
    return () => window.clearTimeout(timer);
  }, [router]);

  if (!ask || shown.length < 2) return null;

  function choose(country: Country) {
    saveCountry(country.code);
    setAsk(false);
    if (country.code !== uk.code) router.push(pageHref(country));
  }

  return (
    <div role="region" aria-label="Choose your country" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-3xl border border-[#5BA3FF]/40 bg-[#071120]/95 p-5 shadow-[0_24px_90px_rgba(0,0,0,.7)] backdrop-blur-xl">
      <p className="text-lg font-black text-white">Where is your business?</p>
      <p className="mt-1 text-sm text-slate-300">Tax rules differ, so each country has its own app and pages. You can change this at the top of any page.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {shown.map((c) => (
          <button
            key={c.code}
            type="button"
            onClick={() => choose(c)}
            className="flex min-h-12 flex-1 items-center justify-center gap-3 whitespace-nowrap rounded-2xl border border-white/15 bg-white/[0.06] px-5 font-black text-white transition hover:border-[#5BA3FF]/60 hover:bg-white/10"
          >
            <Flag code={c.code} />
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
