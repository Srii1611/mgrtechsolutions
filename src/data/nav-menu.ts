/**
 * Header mega-menus (approved prototype 2026-12-04:
 * https://claude.ai/artifact/3wDep7QXb9NJC9kx5Agbao).
 *
 * Hovering or focusing an item previews it. Services show their page's hero
 * headline plus a small drawing based on that page's hero art; industries
 * type their customers' real searches into a search bar.
 *
 * The service headlines are copied from each page's data file
 * (src/data/website-design.ts, src/data/service-pages/*.ts) rather than
 * imported, so the header does not pull those large files into every page.
 * nav-menu.test.ts fails if a copy drifts from its page. No prices here.
 */
import { INDUSTRIES } from '@/data/industries';

export type MenuArt = 'web' | 'seo' | 'shop' | 'ads' | 'social' | 'ai';

export interface ServiceMenuItem {
  name: string;
  link: string;
  art: MenuArt;
  head: string;
  accent: string;
  /** One or two sentences, shortened from the page's hero lede. */
  lede: string;
}

export interface IndustryMenuItem {
  name: string;
  link: string;
  card: string;
  /** Three searches typed into the preview's search bar. */
  queries: readonly string[];
}

export const SERVICE_MENU: readonly { heading: string; items: readonly ServiceMenuItem[] }[] = [
  {
    heading: 'BUILD',
    items: [
      {
        name: 'Website Design & Development',
        link: '/services/website-design',
        art: 'web',
        head: 'A website that brings in calls,',
        accent: 'not just a page that exists.',
        lede: 'Custom websites for contractors and local service businesses. Fast on a phone, set up to be found on Google, and everything stays in your name.',
      },
      {
        name: 'SEO',
        link: '/services/seo',
        art: 'seo',
        head: "If you're not in the map box,",
        accent: "you're not in the running.",
        lede: 'Your Google listing, your town and service pages, and your articles, so Google knows what you do and where. Monthly, with a report you can read.',
      },
      {
        name: 'E-commerce',
        link: '/services/ecommerce',
        art: 'shop',
        head: 'An online store',
        accent: 'that takes orders any hour.',
        lede: 'The whole store: your products, a safe checkout, and shipping and tax set up for how you sell.',
      },
    ],
  },
  {
    heading: 'GROW',
    items: [
      {
        name: 'Google Ads & PPC',
        link: '/services/google-ads',
        art: 'ads',
        head: 'Ads that ring the phone.',
        accent: 'Counted, not guessed.',
        lede: 'We run your Google and Meta ads and count every lead. Your ad accounts stay in your name, with no markup on ad spend.',
      },
      {
        name: 'Social Media Management',
        link: '/services/social-media',
        art: 'social',
        head: 'Your crew does the work.',
        accent: 'We make sure people see it.',
        lede: 'We shoot your jobs, write the captions and handle the posting all month, so you never pick up a camera.',
      },
      {
        name: 'AI Automation',
        link: '/services/ai-automation',
        art: 'ai',
        head: "Don't lose the lead you paid for.",
        accent: 'Replies in seconds, any hour.',
        lede: 'When you cannot pick up, the caller gets a reply in seconds. Quotes that went quiet get a follow-up.',
      },
    ],
  },
];

/** Town-specific searches read better than "near me", so those go first. */
function pickQueries(all: readonly string[]): string[] {
  const local = all.filter((q) => !q.includes('near me'));
  return (local.length >= 3 ? local : [...all]).slice(0, 3);
}

export const INDUSTRY_MENU: readonly IndustryMenuItem[] = INDUSTRIES.map((x) => ({
  name: x.short,
  link: `/industries/${x.slug}`,
  card: x.card,
  queries: pickQueries(x.queries),
}));
