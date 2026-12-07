/**
 * About page copy (rebuilt 2026-12-04 from the approved prototype:
 * https://claude.ai/artifact/BBAqUwZdBhaARGRR6HxUU8). Every string the page
 * renders lives here.
 *
 * Rules for this page (decided with Srii):
 *  - Storytelling, not selling: no stats rows, no prices, no sales banners.
 *  - The founding story is told gently. It never blames or shames anyone,
 *    and nothing is presented as a direct quote.
 *  - The team is shown by role only: no names, no photos.
 *  - Languages: English, Portuguese, Spanish.
 *  - Positioning (spec §4): sell one point of contact, never company size.
 */

export const ABOUT_META = {
  title: 'About',
  description:
    'MGRTECH Solutions is a web studio in Ashland, Massachusetts that listened to contractors before building for them. Hand-coded websites and lead systems for MetroWest service businesses, met in person, in English, Portuguese or Spanish.',
} as const;

/** The big word cycles through these, in order. */
export const HELLO_WORDS = [
  { text: 'hello.', lang: 'en' },
  { text: 'olá.', lang: 'pt' },
  { text: 'hola.', lang: 'es' },
] as const;

export const HELLO = {
  partOfSpeech: 'interjection',
  definition:
    'what we say when you call, in English, Portuguese or Spanish. Usually followed by a visit to the job site.',
  intro:
    'MGRTECH SOLUTIONS is a web studio in Ashland, Massachusetts, built by people who listened to contractors long before building anything for them. We make hand-coded websites for the trades across MetroWest, and we meet you in person.',
} as const;

export const STORY = {
  heading: 'Where we started, and our story',
  paragraphs: [
    'MGRTECH started with conversations, not code. Srii spent a long stretch talking with general contractors, subcontractors and small crews, learning how their work really comes in. One of those conversations led to a co-founder who works in the trades.',
    'Another conversation stayed with us. A contractor had paid for a website, and a few months later it was no longer online, with no easy way to reach whoever had built it. It is a common worry for business owners, and it makes the next decision about a website a lot harder.',
    'So we set out to be the studio that conversation called for: one that meets you in person, stays reachable long after launch, and talks with you in English, Portuguese or Spanish.',
  ],
  idea: {
    label: 'THE IDEA WE BUILT AROUND',
    text: 'A website should outlast the handshake. So should the people who built it.',
    sign: 'MGRTECH, Ashland MA',
  },
} as const;

export const TEAM = {
  heading: 'The people behind the work',
  paragraphs: [
    'You get one point of contact from start to finish. Behind that contact is a small team that has worked on websites, search and the systems around them long enough to know what holds up over time.',
    'Each of them has one clear job, and every project passes through their hands.',
  ],
  roles: [
    {
      role: 'Co-founder, code and operations',
      line: 'Writes every site by hand, runs each project from the first call to launch, and stays your contact after.',
    },
    { role: 'SEO', line: 'Makes sure people nearby can find you when they search.' },
    { role: 'Technical Advisor', line: 'Reviews what we build so it stays fast, secure and dependable.' },
    { role: 'Editor', line: 'Turns the way you describe your work into clear words your customers read.' },
  ],
} as const;

/** Tilted "stickers" around the line "We take the work seriously." */
export type StickerTone = 'accent' | 'sand' | 'cream' | 'mint' | 'outline' | 'paper';

export const STICKERS: {
  heading: string;
  above: readonly { lines: readonly string[]; tone: StickerTone; tilt: number }[];
  below: readonly { lines: readonly string[]; tone: StickerTone; tilt: number }[];
} = {
  heading: 'We take the work seriously.',
  above: [
    { lines: ['Hand-coded.', 'Every line.'], tone: 'accent', tilt: -5 },
    { lines: ['We still pick up', 'after launch.'], tone: 'sand', tilt: 4 },
    { lines: ['Job-site meetings', 'welcome.'], tone: 'cream', tilt: -2 },
  ],
  below: [
    { lines: ['Real footage.', 'Never stock.'], tone: 'mint', tilt: 3 },
    { lines: ['Hello · Olá · Hola'], tone: 'outline', tilt: -4 },
    { lines: ['Straight answers.', 'No pressure.'], tone: 'paper', tilt: 5 },
  ],
};

export const SAY_HELLO = {
  heading: 'Say hello.',
  bookLabel: 'Book a free 15-minute call',
} as const;
