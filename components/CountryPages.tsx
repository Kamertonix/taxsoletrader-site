import Link from 'next/link';
import { pageHref, type Country } from '@/content/countries';
import type { CountryContent, CountryPage, LegalSection } from '@/content/types';
import { supportEmail } from './data';
import InteractiveHomePhone from './InteractiveHomePhone';
import { Card, Pill, Section } from './ui';

type Props = { country: Country; content: CountryContent };

const primary = 'tst-press inline-block rounded-2xl bg-[#2F80FF] px-7 py-4 text-center font-black transition hover:brightness-110';
const secondary = 'inline-block rounded-2xl border border-white/20 bg-white/5 px-7 py-4 text-center font-black transition hover:bg-white/10';

function Title({ pill, title, text }: { pill: string; title: string; text?: string }) {
  return (
    <>
      <Pill>{pill}</Pill>
      <h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight text-balance md:text-6xl">{title}</h1>
      {text && <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{text}</p>}
    </>
  );
}

function Phone({ content }: { content: CountryContent }) {
  return <div className="min-w-0"><InteractiveHomePhone startTiles={content.phone.tiles} greeting={content.phone.greeting} subtitle={content.phone.subtitle} icon={content.appIcon} /></div>;
}

function Faqs({ content }: { content: CountryContent }) {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {content.faqs.map(([q, a]) => (
        <Card key={q}>
          <h3 className="text-lg font-black">{q}</h3>
          <p className="mt-2 leading-7 text-slate-300">{a}</p>
        </Card>
      ))}
    </div>
  );
}

export function CountryHome({ country, content }: Props) {
  const { hero, audience } = content;
  return (
    <>
      <Section className="grid items-center gap-14 pt-12 lg:grid-cols-[1.1fr_.9fr]">
        <div className="min-w-0">
          <Pill>{hero.pill}</Pill>
          <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-[-0.04em] text-balance md:text-7xl">
            {hero.title} <span className="block text-[#5BA3FF]">{hero.highlight}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{hero.text}</p>
          <ul className="mt-6 grid gap-3 text-slate-200 sm:grid-cols-2">
            {hero.bullets.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="text-[#5BA3FF]">✓</span>{x}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={pageHref(country, 'app')} className={primary}>{country.launched ? 'Get the app' : 'Coming soon'}</Link>
            <Link href={pageHref(country, 'features')} className={secondary}>See what it does</Link>
          </div>
          <p className="mt-6 text-sm text-slate-300">{hero.notes.join(' · ')}</p>
        </div>
        <Phone content={content} />
      </Section>

      <Section className="py-0">
        <ul className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-3 md:grid-cols-3 lg:grid-cols-6">
          {content.trust.map(([icon, label]) => <li key={label} className="flex items-center gap-3 rounded-2xl bg-black/20 px-3 py-4 text-sm text-slate-200"><span aria-hidden="true" className="text-xl">{icon}</span>{label}</li>)}
        </ul>
      </Section>

      <Section>
        <h2 className="max-w-3xl text-3xl font-black tracking-tight text-balance md:text-5xl">{audience.title}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{audience.text}</p>
        <ul className="mt-7 grid gap-3 text-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {audience.people.map((x) => <li key={x} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">{x}</li>)}
        </ul>
      </Section>

      <Section className="pt-0">
        <h2 className="text-3xl font-black tracking-tight md:text-5xl">What you can do</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {content.features.slice(0, 6).map((f) => (
            <Card key={f.title}>
              <div aria-hidden="true" className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 text-xl font-black">{f.title}</h3>
              <p className="mt-2 leading-7 text-slate-300">{f.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <h2 className="text-3xl font-black tracking-tight md:text-5xl">Questions</h2>
        <Faqs content={content} />
      </Section>
    </>
  );
}

function FeaturesPage({ content }: Props) {
  return (
    <Section>
      <Title pill="Features" title="What the app does" text={content.tagline} />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {content.features.map((f) => (
          <Card key={f.title}>
            <div aria-hidden="true" className="text-3xl">{f.icon}</div>
            <h2 className="mt-3 text-2xl font-black">{f.title}</h2>
            <p className="mt-3 leading-7 text-slate-300">{f.text}</p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-300">{f.bullets.map((b) => <li key={b}>✓ {b}</li>)}</ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function PricingPage({ country, content }: Props) {
  return (
    <Section>
      <Title pill="Pricing" title="Free for everyday bookkeeping" text="Pay only if you want the detailed figures or the accountant pack." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {content.plans.map((p) => (
          <Card key={p.name} className={p.highlight ? 'border-[#2F80FF]/60' : ''}>
            <h2 className="text-xl font-black">{p.name}</h2>
            <p className="mt-3 text-3xl font-black">{p.price}</p>
            <p className="mt-1 text-sm text-slate-300">{p.note}</p>
            <p className="mt-4 text-slate-200">{p.description}</p>
            <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-300">{p.features.map((x) => <li key={x}>✓ {x}</li>)}</ul>
          </Card>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-slate-300">{content.pricingNote}</p>
      <Link href={pageHref(country, 'app')} className={`${primary} mt-8`}>{country.launched ? 'Get the app' : 'Coming soon'}</Link>
    </Section>
  );
}

function AppPage({ country, content }: Props) {
  const { googlePlay, appStore, points } = content.app;
  return (
    <Section className="grid items-center gap-12 lg:grid-cols-2">
      <div className="min-w-0">
        <Title
          pill="App"
          title={country.launched ? `Get ${content.productName}` : 'Coming soon'}
          text={country.launched ? 'For Android phones and iPhone.' : `${content.productName} is being tested. It will be on Google Play and the App Store.`}
        />
        <div className="mt-8 flex flex-wrap gap-4">
          {country.launched && googlePlay && <a href={googlePlay} target="_blank" rel="noopener noreferrer" className={primary}>Get it on Google Play</a>}
          {country.launched && appStore && <a href={appStore} target="_blank" rel="noopener noreferrer" className={primary}>Download on the App Store</a>}
          {!country.launched && <a href={`mailto:${supportEmail}?subject=${encodeURIComponent(`${content.productName}: tell me when it is ready`)}`} className={primary}>Email me when it is ready</a>}
        </div>
        <ul className="mt-8 grid gap-3 text-slate-200 sm:grid-cols-2">{points.map((x) => <li key={x}>✓ {x}</li>)}</ul>
      </div>
      <Phone content={content} />
    </Section>
  );
}

function SupportPage({ content }: Props) {
  return (
    <Section>
      <Title pill="Support" title="How can we help?" text="Write to us in plain words. We help with the app, not with tax advice." />
      <a href={`mailto:${supportEmail}?subject=${encodeURIComponent(`${content.productName}: support`)}`} className={`${primary} mt-8`}>{supportEmail}</a>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {content.supportTopics.map(([title, text]) => <Card key={title}><h2 className="text-xl font-black">{title}</h2><p className="mt-2 leading-7 text-slate-300">{text}</p></Card>)}
      </div>
      <h2 className="mt-14 text-3xl font-black">Questions</h2>
      <Faqs content={content} />
    </Section>
  );
}

function SecurityPage({ content }: Props) {
  return (
    <Section className="max-w-4xl">
      <Title pill="Security" title="How your records are protected" />
      <div className="mt-10 grid gap-5">
        {content.security.map(([title, text]) => <Card key={title}><h2 className="text-xl font-black">{title}</h2><p className="mt-2 leading-7 text-slate-300">{text}</p></Card>)}
      </div>
    </Section>
  );
}

function LegalText({ sections, level }: { sections: LegalSection[]; level: 'h2' | 'h3' }) {
  const Heading = level;
  return (
    <div className="mt-8 grid gap-8">
      {sections.map((s) => (
        <section key={s.title}>
          <Heading className="text-xl font-black">{s.title}</Heading>
          {s.lines.map((line) => <p key={line} className="mt-3 max-w-[70ch] leading-7 text-slate-300">{line}</p>)}
        </section>
      ))}
    </div>
  );
}

function PrivacyPage({ content }: Props) {
  return (
    <Section className="max-w-4xl">
      <Title pill="Legal" title="Privacy Policy" text={`For the ${content.productName} app. Last updated: ${content.legal.updated}.`} />
      <LegalText sections={content.legal.privacy} level="h2" />
    </Section>
  );
}

function TermsPage({ content }: Props) {
  const id = (heading: string) => heading.toLowerCase().replace(/[^a-z]+/g, '-');
  return (
    <Section className="max-w-4xl">
      <Title pill="Legal" title="Terms" text={`For the ${content.productName} app. Last updated: ${content.legal.updated}.`} />
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        {content.legal.terms.map((t) => <li key={t.heading}><a href={`#${id(t.heading)}`} className="text-[#5BA3FF] underline-offset-4 hover:underline">{t.heading}</a></li>)}
      </ul>
      {content.legal.terms.map((t) => (
        <section key={t.heading} id={id(t.heading)} className="mt-14 scroll-mt-36 border-t border-white/10 pt-10">
          <h2 className="text-3xl font-black">{t.heading}</h2>
          <LegalText sections={t.sections} level="h3" />
        </section>
      ))}
    </Section>
  );
}

function DeleteAccountPage({ country, content }: Props) {
  const subject = encodeURIComponent(`${content.productName}: delete my account and data`);
  const rows = [
    ['Account and sign-in details', 'Deleted'],
    ['Cloud backups, with the records and photos in them', 'Deleted'],
    ['Records and photos on the phone', 'Deleted when you use the button in the app. If you write to us instead, uninstall the app to remove them'],
    ['Subscription', 'Not cancelled by deleting the account. Cancel it in Google Play or the App Store'],
    ['Payment history', 'Kept by Google or Apple under their own rules'],
    ['Free trial record', 'If you started a trial, we keep two codes made from the email address and the phone identifier, so that a second trial is not given. They do not show your name, address or records'],
  ];
  return (
    <Section className="max-w-4xl">
      <Title pill="Your data" title="Delete your account and data" text={`For the ${content.productName} app, by Kamertonix Ltd. Deletion cannot be undone.`} />
      <h2 className="mt-10 text-2xl font-black">In the app</h2>
      <ol className="mt-4 grid list-decimal gap-2 pl-5 leading-7 text-slate-300">
        <li>Open Settings, then Account &amp; Cloud.</li>
        <li>Tap “Export all my data” if you want a copy.</li>
        <li>Tap “Delete my account &amp; data” and confirm twice.</li>
      </ol>
      <h2 className="mt-10 text-2xl font-black">Without the app</h2>
      <p className="mt-3 leading-7 text-slate-300">Write to us from the email address of your account. We check that the request comes from you, delete the account and confirm by email, within one month at the latest.</p>
      <a href={`mailto:${supportEmail}?subject=${subject}`} className={`${primary} mt-5`}>Ask us to delete my account</a>
      <h2 className="mt-10 text-2xl font-black">What happens to each kind of data</h2>
      <dl className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10">
        {rows.map(([what, happens]) => (
          <div key={what} className="grid gap-1 px-4 py-4 sm:grid-cols-2 sm:gap-6">
            <dt className="font-bold">{what}</dt>
            <dd className="leading-7 text-slate-300">{happens}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 leading-7 text-slate-300">{content.deletion.keep}</p>
      <p className="mt-4"><Link href={pageHref(country, 'privacy')} className="text-[#5BA3FF] underline-offset-4 hover:underline">Read the Privacy Policy</Link></p>
    </Section>
  );
}

function CookiesPage() {
  return (
    <Section className="max-w-4xl">
      <Title pill="Legal" title="Cookies" />
      <div className="mt-8 grid gap-5 leading-8 text-slate-300">
        <p>This website does not use advertising or analytics cookies.</p>
        <p>When you choose a country, that choice is saved in your own browser, so that the site opens in the right country next time. It is not sent to us. Clearing the site data in your browser removes it.</p>
        <p>If this changes, we will say so here and ask for your consent where the law requires it.</p>
      </div>
    </Section>
  );
}

export const countryPageViews: Record<CountryPage, (props: Props) => React.ReactNode> = {
  features: FeaturesPage,
  pricing: PricingPage,
  app: AppPage,
  support: SupportPage,
  security: SecurityPage,
  privacy: PrivacyPage,
  terms: TermsPage,
  'delete-account': DeleteAccountPage,
  cookies: CookiesPage,
};

export const countryPageTitles: Record<CountryPage, string> = {
  features: 'Features',
  pricing: 'Pricing',
  app: 'App',
  support: 'Support',
  security: 'Security',
  privacy: 'Privacy Policy',
  terms: 'Terms',
  'delete-account': 'Delete account and data',
  cookies: 'Cookies',
};
