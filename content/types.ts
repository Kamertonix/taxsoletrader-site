export type LegalSection = { title: string; lines: string[] };
export type CountryCode = 'uk' | 'ie';

/** Pages every country has. The key is also the end of its address. */
export const countryPages = ['features', 'pricing', 'app', 'support', 'security', 'privacy', 'terms', 'delete-account', 'cookies'] as const;
export type CountryPage = (typeof countryPages)[number];

export type Feature = { icon: string; title: string; text: string; bullets: string[] };
export type Plan = { name: string; badge?: string; price: string; note: string; description: string; features: string[]; highlight?: boolean };
export type Tile = { id: string; icon: string; title: string; ring?: string };

/** Everything a visitor of one country can read. One file per country. */
export type CountryContent = {
  productName: string;
  logo: string;
  appIcon: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  pageDescriptions: Record<CountryPage, string>;
  hero: { pill: string; title: string; highlight: string; text: string; bullets: string[]; notes: string[] };
  trust: [icon: string, label: string][];
  audience: { title: string; text: string; people: string[] };
  features: Feature[];
  plans: Plan[];
  pricingNote: string;
  phone: { greeting: string; subtitle: string; tiles: Tile[] };
  app: { googlePlay?: string; appStore?: string; points: string[] };
  faqs: [question: string, answer: string][];
  supportTopics: [title: string, text: string][];
  security: [title: string, text: string][];
  deletion: { keep: string };
  legal: { updated: string; privacy: LegalSection[]; terms: { heading: string; sections: LegalSection[] }[] };
  notice: { text: string; sources: [label: string, url: string][] };
};
