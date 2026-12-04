/**
 * FAQ page copy (rebuilt 2026-12-04 from the approved prototype:
 * https://claude.ai/artifact/5BrHnw2HUtA91uDy1WYKbw). Every string the page
 * renders lives here, and the groups feed the FAQPage JSON-LD.
 *
 * Rules for this page (decided with Srii):
 *  - No phone number anywhere on the page (the footer shows socials only).
 *  - No prices in the hero. The Cost group keeps its prices, all via prices.ts.
 *  - The hero chat sells the human side: plain English, in person, still
 *    answering after launch, Portuguese and Spanish.
 *  - Positioning (spec §4): one point of contact, never company size.
 */
import { LAUNCH, PRICES, money, perMonth } from '@/data/prices';

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  /** Jump-chip label in the hero. */
  chip: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_META = {
  title: 'FAQ',
  description:
    'Straight answers to what contractors ask before hiring a web studio: cost, monthly fees, timelines, meeting in person, Portuguese and Spanish, Google, and who owns the site.',
} as const;

export const FAQ_HERO = {
  pill: 'FAQ',
  headline: 'Ask us anything. We answer straight.',
  lede: "The things contractors ask us before they trust anyone with their website, answered in plain English. If yours isn't here, ask it.",
} as const;

/** The hero chat window. `them` is the contractor, `us` is MGRTECH. */
export const FAQ_CHAT = {
  name: 'MGRTECH',
  status: 'replies by the next business day',
  thread: [
    { from: 'them', text: 'Honestly, I’m not good with computers.' },
    { from: 'us', text: 'That’s what we’re here for. You tell us about your work, we handle the rest.' },
    { from: 'them', text: 'I’m on a job site most days.' },
    { from: 'us', text: 'Then we’ll meet you there. MetroWest is home.' },
    { from: 'them', text: 'Will you still answer once the site is live?' },
    { from: 'us', text: 'Yes. Same people, long after launch.' },
    { from: 'them', text: 'Posso falar em português?', lang: 'pt' },
    { from: 'us', text: 'Claro! Português, Español or English.' },
  ],
} as const satisfies {
  name: string;
  status: string;
  thread: readonly { from: 'them' | 'us'; text: string; lang?: string }[];
};

const [site, system, custom] = PRICES.website.tiers;
const [care, careFollow, careGrowth] = PRICES.care.tiers;
const seoEntry = PRICES.seo.tiers[0];

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'cost',
    chip: 'COST',
    title: 'Cost',
    items: [
      {
        q: 'How much does a website cost?',
        a: `${site.name} is ${money(site.oneTime)} and ${system.name} is ${money(system.oneTime)}, paid once. Rebuilds and custom builds start at ${money(custom.oneTime)}. After a free 15-minute call you get the price in writing, and it does not change unless the job does.`,
      },
      {
        q: 'Are there monthly fees?',
        a: `Only if you want them. Care plans are ${money(care.monthly)}, ${money(careFollow.monthly)} or ${money(careGrowth.monthly)} a month, and hosting is included in all three. Nothing recurring shows up on an invoice you did not agree to in writing.`,
      },
      {
        q: 'How do I pay for a bigger project?',
        a: `For a rebuild or custom build, a ${PRICES.depositPercent}% deposit starts the work, and the rest is set out in writing before we begin.`,
      },
    ],
  },
  {
    id: 'work',
    chip: 'THE WORK',
    title: 'The work',
    items: [
      {
        q: 'I am not good with computers. Will I have to do much?',
        a: 'Not much. One conversation so we understand your business, your photos (phone photos are fine), and logins to anything you already have. We write the pages and handle the setup, and you review everything before it goes live.',
      },
      {
        q: 'How long until my site is live?',
        a: `About ${LAUNCH.standard} from yes for ${site.name} and ${system.name}. Rebuilds and custom builds take ${LAUNCH.custom}, with the date in writing before we start.`,
      },
      {
        q: 'Can we meet in person?',
        a: 'Yes. MetroWest is home, so we can meet at your shop, your office or the job site. If a call is easier, that works too.',
      },
      {
        q: 'Can we talk in Portuguese or Spanish?',
        a: 'Yes. We work with clients in English, Portuguese and Spanish, on calls and in person.',
      },
      {
        q: 'Who writes the words on my site?',
        a: 'We do. Our editor turns the way you describe your work into clear pages, and you approve every word before launch.',
      },
      {
        q: 'What if I already have a website?',
        a: 'We can rebuild it. We keep what is working, carry your content and addresses over so you do not lose your place on Google, and rebuild the rest by hand.',
      },
    ],
  },
  {
    id: 'after',
    chip: 'AFTER LAUNCH',
    title: 'After launch',
    items: [
      {
        q: 'Will I show up on Google?',
        a: `Every site is built so Google can read it, with your Google Business Profile connected and a page for each service you offer. Rankings grow over time. If you want ongoing help climbing them, local SEO plans start at ${perMonth(seoEntry.monthly)} plus a ${money(PRICES.seo.setup)} setup.`,
      },
      {
        q: 'Can you guarantee I will be number one on Google?',
        a: 'No, and be careful with anyone who does. Nobody controls Google. What we can promise is the work that moves rankings: the right pages, a complete Google profile, and a plain report each month on what changed.',
      },
      {
        q: 'Will you still pick up after the site goes live?',
        a: 'Yes. You keep the same contact after launch. Small changes are a quick message, and bigger additions get a clear price before any work starts.',
      },
    ],
  },
  {
    id: 'trust',
    chip: 'TRUST',
    title: 'Trust',
    items: [
      {
        q: 'My last website person disappeared. How do I know you will not?',
        a: 'It is a fair question. Your domain is registered in your name, and the content and code are yours from day one, so your site never depends on us staying around. We are also local: we work across MetroWest and meet people in person.',
      },
      {
        q: 'Do I own my website?',
        a: 'Yes, completely. The domain, the content and the code are yours. If you ever decide to move on, everything goes with you.',
      },
      {
        q: 'Do you only work in MetroWest?',
        a: 'Most of our clients are in MetroWest, close enough to meet in person. If you are further away and the fit is right, ask. Good projects travel.',
      },
    ],
  },
];

export const FAQ_CLOSE = {
  heading: "Ask the one that isn't here.",
  bookLabel: 'Book a free 15-minute call',
} as const;
