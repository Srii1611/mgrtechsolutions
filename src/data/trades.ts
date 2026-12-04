/**
 * Trades & Contractors page copy. Every string the page renders lives here.
 *
 * Decided 2026-12-03: this one page replaces the four-card /industries page.
 * Trades are where the search demand is and where every live client site
 * sits. Other industries get their own page only once there is a real client
 * in them (see docs/STATUS.md).
 *
 * Positioning rule (spec §4): nothing here may claim the company is one
 * person. First person singular is fine where Srii speaks to the reader.
 */

export const TRADES_HERO = {
  breadcrumb: 'TRADES & CONTRACTORS',
  headline: 'Websites for the trades.',
  headlineAccent: 'Built to ring the phone.',
  lede:
    'Plumbers, electricians, plasterers, tile setters, landscapers: businesses where one call is a real job. I build the site, the local search setup and the follow-up that turn a homeowner’s search into that call.',
  secondaryCta: 'Free site review',
  secondaryHref: '/contact#review',
} as const;

/** The trades this page is written for. A list of who it fits, not a client list. */
export const TRADES_LIST = [
  'Plumbers',
  'Electricians',
  'HVAC',
  'Roofers',
  'Plasterers',
  'Tile & stone',
  'Landscapers',
  'Painters',
  'Remodelers',
  'General contractors',
] as const;

export const TRADES_PROBLEM = {
  eyebrow: '— HOW HOMEOWNERS HIRE',
  headline: 'The job goes to whoever',
  headlineAccent: 'answers first and looks legit.',
  body: [
    'A homeowner searching at 9 p.m. for an emergency plumber isn’t comparison-shopping for a week. They’re calling whoever answers first and looks legitimate. Trust and speed decide the job before you ever meet.',
    'So a trade site has one job: answer the questions a homeowner has before they call, then make the call easy. Everything below is built around that.',
  ],
} as const;

export const TRADES_NEEDS = {
  eyebrow: '— WHAT EVERY TRADE SITE GETS',
  headline: 'Four things a trade site',
  headlineAccent: 'can’t skip.',
  items: [
    {
      title: 'Every town you actually work in',
      text: 'A service-area page for each town you cover, not just your home base, so you show up when someone searches the next town over.',
    },
    {
      title: 'Proof before the scroll',
      text: 'License, insurance and years in business where a homeowner sees them first. People check before they call.',
    },
    {
      title: 'Your real work',
      text: 'Photos of your own jobs, not stock images of someone else’s kitchen. The gallery does the selling.',
    },
    {
      title: 'No lead lost to a busy job site',
      text: 'A call button on every screen and a missed-call text-back, so being on a ladder never costs you a job.',
    },
  ],
} as const;

export const TRADES_WORK = {
  eyebrow: '— LIVE TRADE SITES',
  headline: 'Three trades.',
  headlineAccent: 'Three live client sites.',
  lede: 'Real businesses on their own domains, not demos. Each frame scrolls through the whole site.',
  /** Slugs from src/data/work-showcase.ts; outcome lines come from WORK in home.ts. */
  slugs: ['emanuel-blueboard', 'master-tile', 'lj-landscaping'],
} as const;

export const TRADES_SERVICES = {
  eyebrow: '— WHAT I DO FOR TRADES',
  headline: 'Start with the piece',
  headlineAccent: 'that’s costing you calls.',
  items: [
    {
      label: 'Website Design',
      href: '/services/website-design',
      text: 'A site that answers what a homeowner asks before calling: where you work, proof you’re legit, your real jobs.',
    },
    {
      label: 'SEO',
      href: '/services/seo',
      text: 'Service-area pages and a Google Business Profile set up properly, so you show up in the towns you cover.',
    },
    {
      label: 'Google Ads',
      href: '/services/google-ads',
      text: 'Ads that run only in your service area and land on a page about that one job.',
    },
    {
      label: 'AI Automation',
      href: '/services/ai-automation',
      text: 'Missed-call text-back and instant replies to web forms, so the first business to respond is you.',
    },
  ],
} as const;

export const TRADES_GUIDES = {
  heading: 'Guides for trade businesses',
} as const;

export const TRADES_CLOSE = {
  eyebrow: '— FREE SITE REVIEW',
  headline: 'Send your URL. Get the 3 things costing you calls.',
  body: 'Free, honest, one email. No follow-up sequence. Or skip the form and call: a person answers.',
  callLabel: 'Call',
  secondaryCta: 'Free site review',
  secondaryHref: '/contact#review',
} as const;

export const TRADES_META = {
  title: 'Website Design for Trades & Contractors',
  description:
    'Websites, local SEO and missed-call follow-up for plumbers, electricians, plasterers, tile setters and landscapers in MetroWest, MA. See three live trade sites.',
} as const;
