import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { countryPageTitles, countryPageViews } from '@/components/CountryPages';
import { CountryShell } from '@/components/CountryShell';
import { countries, countryByBase, pageHref } from '@/content/countries';
import { countryContent } from '@/content';
import { countryPages, type CountryPage } from '@/content/types';

type Props = { params: Promise<{ country: string; page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return countries.filter((c) => c.base).flatMap((c) => countryPages.map((page) => ({ country: c.base.slice(1), page })));
}

function find(params: { country: string; page: string }) {
  const country = countryByBase(params.country);
  const content = country && countryContent[country.code];
  const page = countryPages.find((p) => p === params.page) as CountryPage | undefined;
  return country && content && page ? { country, content, page } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = find(await params);
  if (!found) return {};
  const { country, content, page } = found;
  const title = `${countryPageTitles[page]} | ${content.productName}`;
  const description = content.pageDescriptions[page];
  const url = pageHref(country, page);
  return {
    title,
    description,
    keywords: null,
    alternates: { canonical: url },
    robots: country.launched ? undefined : { index: false },
    openGraph: { title, description, url, siteName: content.productName, images: [content.appIcon], type: 'website' },
  };
}

export default async function Page({ params }: Props) {
  const found = find(await params);
  if (!found) notFound();
  const { country, content, page } = found;
  const View = countryPageViews[page];
  return (
    <CountryShell country={country} content={content}>
      <View country={country} content={content} />
    </CountryShell>
  );
}
