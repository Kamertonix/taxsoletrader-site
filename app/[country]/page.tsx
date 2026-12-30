import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CountryHome } from '@/components/CountryPages';
import { CountryShell } from '@/components/CountryShell';
import { countries, countryByBase, pageHref } from '@/content/countries';
import { countryContent } from '@/content';

type Props = { params: Promise<{ country: string }> };

// Only the countries in content/countries.ts; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return countries.filter((c) => c.base).map((c) => ({ country: c.base.slice(1) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = countryByBase((await params).country);
  const content = country && countryContent[country.code];
  if (!country || !content) return {};
  const url = pageHref(country);
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: null,
    alternates: { canonical: url },
    robots: country.launched ? undefined : { index: false },
    openGraph: { title: content.metaTitle, description: content.metaDescription, url, siteName: content.productName, images: [content.appIcon], type: 'website' },
  };
}

export default async function Page({ params }: Props) {
  const country = countryByBase((await params).country);
  const content = country && countryContent[country.code];
  if (!country || !content) notFound();
  return (
    <CountryShell country={country} content={content}>
      <CountryHome country={country} content={content} />
    </CountryShell>
  );
}
