import Image from 'next/image';
import Link from 'next/link';
import { pageHref, type Country } from '@/content/countries';
import type { CountryContent, CountryPage } from '@/content/types';
import { CountryMenu } from './CountryMenu';
import { supportEmail } from './data';
import { Background } from './ui';

const nav: [string, CountryPage][] = [['Features', 'features'], ['Pricing', 'pricing'], ['Support', 'support'], ['App', 'app']];
const legal: [string, CountryPage][] = [['Privacy Policy', 'privacy'], ['Terms', 'terms'], ['Delete Account & Data', 'delete-account'], ['Cookies', 'cookies']];

type Props = { country: Country; content: CountryContent };

/** Header and footer of a country. Every link stays in that country. */
export function CountryShell({ country, content, children }: Props & { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#02050c] text-white">
      <Background />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#030711]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pt-4 pb-3 sm:px-5 md:pb-4 lg:px-8">
          <Link href={pageHref(country)}>
            <Image src={content.logo} alt={content.productName} width={504} height={125} priority className="h-auto w-[150px] sm:w-[210px] md:w-[240px]" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-semibold text-slate-300 md:flex">
            {nav.map(([label, page]) => <Link key={page} href={pageHref(country, page)} className="transition hover:text-white">{label}</Link>)}
          </nav>
          <div className="flex items-center gap-3">
            <CountryMenu current={country.code} />
            <Link href={pageHref(country, 'app')} className="tst-press hidden whitespace-nowrap rounded-2xl bg-[#2F80FF] px-5 py-3 text-sm font-black transition hover:brightness-110 sm:block">
              {country.launched ? 'Get the app' : 'Coming soon'}
            </Link>
          </div>
        </div>
        <nav aria-label="Main" className="flex justify-between gap-2 border-t border-white/10 px-4 text-sm font-semibold text-slate-300 md:hidden">
          {nav.map(([label, page]) => <Link key={page} href={pageHref(country, page)} className="px-1 py-3">{label}</Link>)}
        </nav>
      </header>
      <main className="flex-1 overflow-x-clip">{children}</main>
      <footer className="relative z-10 border-t border-white/10 bg-[#02050c]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[2fr_1fr_1fr] lg:px-8">
          <div>
            <Image src={content.logo} alt="" width={504} height={125} className="h-auto w-[200px]" />
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300">{content.tagline}</p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">{content.notice.text}</p>
            <ul className="mt-2 grid gap-2 text-sm">
              {content.notice.sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-[#5BA3FF] underline-offset-4 hover:underline">{label}</a></li>)}
            </ul>
          </div>
          <FooterLinks country={country} title="Product" items={[...nav, ['Security', 'security']]} />
          <div>
            <FooterLinks country={country} title="Legal" items={legal} />
            <a href={`mailto:${supportEmail}`} className="mt-3 block text-sm text-slate-300 hover:text-white">{supportEmail}</a>
          </div>
        </div>
        <p className="mx-auto max-w-7xl px-5 pb-10 text-sm text-slate-400 lg:px-8">© 2026 Kamertonix Ltd. Tax Sole Trader® is a registered UK trade mark.</p>
      </footer>
    </div>
  );
}

function FooterLinks({ country, title, items }: { country: Country; title: string; items: [string, CountryPage][] }) {
  return (
    <div>
      <h2 className="font-black text-white">{title}</h2>
      <ul className="mt-4 grid gap-3 text-sm text-slate-300">
        {items.map(([label, page]) => <li key={page}><Link href={pageHref(country, page)} className="hover:text-white">{label}</Link></li>)}
      </ul>
    </div>
  );
}
