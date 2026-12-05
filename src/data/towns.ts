/**
 * Town pages: /areas/[slug]. One page per MetroWest town, launched with the
 * three where the work already is (SEO task 4, 2026-12-05).
 *
 * Rules for this file:
 *  - Each town must say something true that only applies to that town: where
 *    our clients are, local roads and neighborhoods, a sourced number. Pages
 *    that only swap the town name are doorway pages, which Google penalizes.
 *    towns.test.ts fails if two towns share a sentence.
 *  - Client facts come from the clients' own live sites (checked 2026-12-05):
 *    Emanuel Blueboard, Master Tile Installation and L&J Landscaping are all
 *    based in Framingham; L&J serves Natick; Emanuel serves Natick and Ashland.
 *  - Population figures: 2020 U.S. Census.
 *  - Every price comes from src/data/prices.ts, never typed here.
 *  - Positioning (spec §4): one point of contact, never company size.
 */
import { LAUNCH } from '@/data/prices';
import { PRICE_ANSWER } from '@/data/industries';
import type { IndustryStat, Pair } from '@/data/industries';

export type Town = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  /** What people in this town type. The first one names the town. */
  queries: readonly string[];
  h1: readonly [string, string];
  lede: string;
  intro: string;
  stats: readonly IndustryStat[];
  statsSource: string;
  localHeading: readonly [string, string];
  local: readonly Pair[];
  /** Trade page slugs to feature, most relevant first. */
  trades: readonly string[];
  faq: readonly { q: string; a: string; fromPrices?: boolean }[];
};

const PRICE_FAQ = { q: 'How much does a website cost?', a: PRICE_ANSWER, fromPrices: true } as const;
const LANGS: IndustryStat = { value: 3, label: 'languages we work in: English, Portuguese and Spanish' };
const DAYS: IndustryStat = { value: LAUNCH.standardDays, label: 'days from yes to a live site on a standard build' };

export const TOWNS: readonly Town[] = [
  {
    slug: 'framingham-ma',
    name: 'Framingham',
    metaTitle: 'Website Design in Framingham, MA',
    metaDescription:
      'Websites, local SEO and lead systems for Framingham contractors and service businesses. Our three live client sites all belong to Framingham businesses. Met in person, in English, Portuguese or Spanish.',
    queries: ['web design framingham ma', 'website designer framingham', 'local seo framingham', 'contractor website framingham'],
    h1: ['Website design in', 'Framingham, MA.'],
    lede: 'For Framingham contractors, trades and local shops. A site that shows up when someone in the city searches for your work, and turns that search into a call.',
    intro:
      'Framingham is where our work already is. The three client sites we have live today, Emanuel Blueboard, Master Tile Installation and L&J Landscaping, all belong to Framingham businesses. It is a city of more than 72,000 people, so a search like “tile installer framingham” has real competition. The business that loads fast on a phone and has a page for that exact job is the one that gets the call.',
    stats: [
      { value: 3, label: 'live client sites, all for Framingham businesses' },
      { value: 72362, label: 'people live in Framingham' },
      LANGS,
    ],
    statsSource: 'Population: 2020 U.S. Census. Client sites: listed below.',
    localHeading: ['Why Framingham businesses', 'work with us.'],
    local: [
      ['We’ve built here already', 'Plastering, tile and landscaping sites for Framingham companies, live and taking calls. You can look at them before you talk to us.'],
      ['Portuguese and Spanish, not just English', 'Framingham has one of the largest Brazilian communities in the United States. We hold calls and meetings in Portuguese or Spanish whenever that suits you better.'],
      ['Pages for the parts of the city you cover', 'People search by job and by place: Saxonville, Nobscot, Downtown or the next town over. We write pages for the jobs you do and the areas you serve.'],
    ],
    trades: ['contractors', 'landscaping', 'plumbing', 'electricians', 'hvac', 'roofing', 'auto-repair', 'retail'],
    faq: [
      { q: 'Have you built websites for Framingham businesses?', a: 'Yes. Emanuel Blueboard, Master Tile Installation and L&J Landscaping are all Framingham businesses, and all three sites are live. They are shown further down this page.' },
      { q: 'Can we meet in person in Framingham?', a: 'Yes. We are next door in Ashland, so we come to your office, shop or job site for the first meeting.' },
      { q: 'Can we talk in Portuguese?', a: 'Sim. We work with clients in English, Portuguese and Spanish, on calls and in person.' },
      PRICE_FAQ,
    ],
  },
  {
    slug: 'natick-ma',
    name: 'Natick',
    metaTitle: 'Website Design in Natick, MA',
    metaDescription:
      `Websites, local SEO and lead systems for Natick contractors, trades and shops. Built in nearby Ashland, met in person, live in about ${LAUNCH.standard}.`,
    queries: ['web design natick ma', 'website designer natick', 'local seo natick ma', 'small business website natick'],
    h1: ['Website design in', 'Natick, MA.'],
    lede: 'For Natick contractors, trades and shops. Found on Google and Maps by the people around you, and easy to call from a phone.',
    intro:
      'Natick sits between Framingham and Wellesley, with Route 9 and the Mass Pike running through it and about 37,000 people living in it. Two of the businesses we build for, L&J Landscaping and Emanuel Blueboard, already take jobs in Natick. A customer here has the whole Route 9 corridor to choose from, so the business that shows up first in the map results and looks trustworthy on a phone is the one they call.',
    stats: [
      { value: 37006, label: 'people live in Natick' },
      { value: 2, label: 'of our client businesses already take jobs in Natick' },
      DAYS,
    ],
    statsSource: 'Population: 2020 U.S. Census. Client service areas: from their own websites.',
    localHeading: ['Why Natick businesses', 'work with us.'],
    local: [
      ['Close enough to meet', 'Ashland is a short drive down Route 135. The first meeting happens at your place, not on a video call.'],
      ['Seen in the map results', 'With so many businesses along Route 9 and in Natick Center, the map box is where most local calls start. We keep your Google Business Profile complete and current.'],
      ['A page for each part of town', 'Natick Center, South Natick and West Natick are searched separately. We write pages for the jobs you do and the places you cover.'],
    ],
    trades: ['landscaping', 'contractors', 'hvac', 'electricians', 'plumbing', 'roofing', 'retail', 'auto-repair'],
    faq: [
      { q: 'Do you work with Natick businesses?', a: 'Yes. We are based in Ashland and work across MetroWest. L&J Landscaping and Emanuel Blueboard, two of our clients, both serve Natick.' },
      { q: 'How do I show up in the Google map results in Natick?', a: 'A complete Google Business Profile, a website with a page for each service, steady reviews and the same name, address and phone everywhere you are listed. We set all four up and keep them current.' },
      { q: 'How long does a new website take?', a: `A standard build is live in about ${LAUNCH.standard} from the day you say yes. Custom builds take ${LAUNCH.custom}.` },
      PRICE_FAQ,
    ],
  },
  {
    slug: 'ashland-ma',
    name: 'Ashland',
    metaTitle: 'Website Design in Ashland, MA',
    metaDescription:
      'MGRTECH Solutions is based in Ashland, MA. Websites, local SEO and lead systems for Ashland trades and local businesses, from a studio in town.',
    queries: ['web design ashland ma', 'website designer ashland', 'local seo ashland ma', 'ashland ma small business website'],
    h1: ['Website design in', 'Ashland, MA.'],
    lede: 'MGRTECH is based in Ashland. Websites and local search for the businesses we live and work next to.',
    intro:
      'Ashland is home. The Boston Marathon comes down Route 135 through the middle of town on its way from Hopkinton, and until 1924 the race started here. We build websites for the trades and shops around us, and Emanuel Blueboard, one of our clients, already takes jobs in Ashland. In a town this size, fewer businesses are fighting for each search, so a strong site and a complete Google profile can make you the obvious name sooner.',
    stats: [
      { value: 1, label: 'studio based right here in Ashland' },
      DAYS,
      LANGS,
    ],
    statsSource: 'Launch time and languages as written on our Services and About pages.',
    localHeading: ['Why Ashland businesses', 'work with us.'],
    local: [
      ['Your neighbors, not a call center', 'We are in Ashland, so meeting up means a short drive, and after launch you can still reach the same person who built your site.'],
      ['Show up for nearby towns too', 'Ashland businesses often work in Hopkinton, Holliston, Framingham and Southborough. We add a page for each town you cover, so you are found there as well.'],
      ['Built to be the obvious choice', 'A smaller town means fewer competitors for each search. A fast site, a full Google profile and steady reviews can put you at the top of the list.'],
    ],
    trades: ['contractors', 'landscaping', 'electricians', 'plumbing', 'hvac', 'roofing', 'auto-repair', 'retail'],
    faq: [
      { q: 'Are you really based in Ashland?', a: 'Yes. MGRTECH Solutions is an Ashland, Massachusetts company. We do not publish a street address, but we meet clients in person across MetroWest.' },
      { q: 'Do you only work in Ashland?', a: 'No. Ashland is home, and we work with businesses across MetroWest, including Framingham, Natick, Hopkinton, Holliston, Southborough, Westborough and Marlborough.' },
      { q: 'Can you help my business show up in Hopkinton and Holliston too?', a: 'Yes. We write a page for each town you work in and list those towns as service areas on your Google Business Profile.' },
      PRICE_FAQ,
    ],
  },
];

export function getTown(slug: string): Town | undefined {
  return TOWNS.find((t) => t.slug === slug);
}
