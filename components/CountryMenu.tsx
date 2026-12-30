'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { countries, samePage } from '@/content/countries';
import { countryPages, type CountryCode } from '@/content/types';
import { saveCountry } from './countryChoice';
import { Flag } from './Flag';

/** Country menu in the header. Opens the same page for the other country. */
export function CountryMenu({ current }: { current: CountryCode }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const shown = countries.filter((c) => c.visible);
  const active = countries.find((c) => c.code === current);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  if (shown.length < 2 || !active) return null;

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={`Country: ${active.name}. Change country`}
        className="flex h-11 items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-3 text-sm font-black text-white transition hover:bg-white/10"
      >
        <Flag code={active.code} />
        <span>{active.short}</span>
        <span aria-hidden="true" className="text-[10px] text-slate-400">▼</span>
      </button>
      {open && (
        <ul className="absolute right-0 top-[calc(100%+8px)] w-60 rounded-2xl border border-white/15 bg-[#071120] p-2 shadow-[0_24px_70px_rgba(0,0,0,.6)]">
          {shown.map((c) => (
            <li key={c.code}>
              <Link
                href={samePage(c, pathname, countryPages)}
                aria-current={c.code === current ? 'true' : undefined}
                onClick={() => {
                  saveCountry(c.code);
                  setOpen(false);
                }}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-white transition hover:bg-white/10 ${c.code === current ? 'bg-white/[0.07]' : ''}`}
              >
                <Flag code={c.code} />
                <span>{c.name}</span>
                {!c.launched && <span className="ml-auto text-xs font-semibold text-slate-400">Coming soon</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
