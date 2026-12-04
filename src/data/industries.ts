/**
 * Industries copy: the /industries hub and one page per trade (/industries/[slug]).
 * Approved prototype 2026-12-03: https://claude.ai/artifact/FQpnZERiCvMdtZFAJy9P5d
 *
 * Pages are named the way customers search ("website design for plumbers"), not
 * after the clients we already have, so the list is not limited to past work.
 * Order loosely follows US search demand for "<trade> website design"
 * (DataForSEO, pulled 2026-12-03), used as a reference only.
 *
 * Rules for this file:
 *  - Every price comes from src/data/prices.ts (a test fails on a typed "$" + digits).
 *  - No invented results. Stats are facts that hold for every trade.
 *  - Real client work lives in WORK, labeled LIVE / BUILT / DEMO, and is not
 *    tied to any one industry.
 *  - Positioning (spec §4): sell one point of contact and no handoffs, never
 *    company size. "I" is fine where Srii speaks to the reader.
 */
import { LAUNCH, money, perMonth, priceLine, tierOf } from '@/data/prices';
import type { GuidePage } from '@/data/related-guides';

const SITE_TIER = tierOf('website', 'site');
const SYSTEM_TIER = tierOf('website', 'system');
const CUSTOM_TIER = tierOf('website', 'custom');
const STORE_TIER = tierOf('commerce', 'store');
const CARE_TIER = tierOf('care', 'care');
const MISSED_CALL = tierOf('ai', 'missed-call');
const MAP_PACK = tierOf('seo', 'map-pack');

const SITE_PRICE = money(SITE_TIER.oneTime ?? 0);
const SYSTEM_PRICE = money(SYSTEM_TIER.oneTime ?? 0);
const CUSTOM_PRICE = money(CUSTOM_TIER.oneTime ?? 0);
const STORE_PRICE = money(STORE_TIER.oneTime ?? 0);
const CARE_PRICE = perMonth(CARE_TIER.monthly ?? 0);

export const PRICE_ANSWER = `${SITE_TIER.name} is ${SITE_PRICE} and ${SYSTEM_TIER.name} is ${SYSTEM_PRICE}, one time, live in about ${LAUNCH.standard}. Custom builds start at ${CUSTOM_PRICE}. Hosting comes with a Care plan, from ${CARE_PRICE}.`;

const MISSED_CALL_LINE = `Missed-Call Rescue (${priceLine(MISSED_CALL)}) texts back anyone whose call you miss, so they wait for you instead of calling the next name on the list.`;

const SEO_PRICE_LINE = `Local SEO plans start at ${priceLine(MAP_PACK)} plus a one-time setup, and work on the site you have or one I build.`;

export type IndustryStat = { value: number; prefix?: string; label: string };
export type Pair = readonly [heading: string, text: string];

export type Industry = {
  slug: string;
  /** Short name for nav menus and the footer. */
  short: string;
  /** Card title and pill. */
  name: string;
  /** "What I build for {buildFor}." */
  buildFor: string;
  metaTitle: string;
  metaDescription: string;
  card: string;
  /** What this trade's customers type. The first one shows on the card, so keep it short. */
  queries: readonly string[];
  h1: readonly [string, string];
  lede: string;
  intro: string;
  stats?: readonly IndustryStat[];
  problems: readonly Pair[];
  build: readonly Pair[];
  subs: readonly Pair[];
  /** Optional "get found" section for trades where search is the main lead source. */
  seo?: { heading: string; lede: string; points: readonly Pair[]; price: string };
  faq: readonly { q: string; a: string }[];
  guides: GuidePage;
};

export const DEFAULT_STATS: readonly IndustryStat[] = [
  { value: LAUNCH.standardDays, label: `days from yes to a live site, for ${SITE_TIER.name} and ${SYSTEM_TIER.name}` },
  { value: SITE_TIER.oneTime ?? 0, prefix: '$', label: 'starting price, written on the Services page' },
  { value: 1, label: 'point of contact from the first call to launch' },
];

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: 'contractors',
    short: 'Contractors & Builders',
    name: 'Contractors & Builders',
    buildFor: 'contractors',
    metaTitle: 'Website Design & SEO for Contractors',
    metaDescription:
      'Websites and SEO for general contractors, remodelers and builders: project pages that win the big jobs, a page for every service, and estimates that arrive ready.',
    card: 'Remodelers, builders and general contractors. Project pages that win the big jobs.',
    queries: ['contractor near me', 'kitchen remodel framingham', 'general contractor ma', 'home addition contractor ma', 'basement finishing natick'],
    h1: ['Website design for', 'contractors and builders.'],
    lede: 'For general contractors, remodelers and construction companies. A site that shows the projects, answers the first questions and turns a search into a site visit.',
    intro:
      'Big jobs start with a long look. A homeowner planning a kitchen or an addition reads every page, studies the photos and shortlists two or three firms before calling anyone. Your website does the first meeting for you. It has to look like the company that finishes on time.',
    problems: [
      ['Your best projects aren’t on the site.', 'Finished kitchens and additions sell the next job. A project page with real photos and a short story does more than a gallery of twelve thumbnails.'],
      ['Every service is crammed onto one page.', 'Kitchens, baths, additions and basements are four different searches. Each needs its own page to show up for it.'],
      ['Leads arrive with no details.', 'A form that asks for the job, the town and the timeline means your first call is a real conversation, not twenty questions.'],
    ],
    build: [
      ['Project pages that sell', 'Each finished job gets a page: photos, scope, town and timeline, so the next homeowner sees exactly what you do.'],
      ['A page for each service', 'Kitchens, baths, additions, basements and decks, one page each, written the way people search for them.'],
      ['Estimates that arrive ready', 'A request form that captures the scope, budget range and timing, plus tap to call on every page.'],
    ],
    subs: [
      ['Kitchen remodels', 'Layouts, finishes and before-and-after photos.'],
      ['Bathroom remodels', 'Full gut jobs and refreshes, shown room by room.'],
      ['Additions', 'Bigger projects with a clear process from plans to keys.'],
      ['Basement finishing', 'Unused space turned into rooms people want.'],
      ['Decks & porches', 'Outdoor builds with materials and options spelled out.'],
      ['New construction', 'Custom homes and builds, with project timelines.'],
    ],
    seo: {
      heading: 'Contractor SEO: get found for the jobs you want.',
      lede: 'A good site is the start. Contractor SEO is the ongoing work that moves it up for the searches that bring in big projects, in the towns you want to work in.',
      points: [
        ['Service and town pages', 'A page for each job and each town you cover, written for the search a homeowner actually makes.'],
        ['Your Google Business Profile', 'Kept complete and current, with project photos and services, so you show up in the map results.'],
        ['Reviews and monthly reporting', 'A steady way to ask for reviews, and a plain report each month on where you rank and what changed.'],
      ],
      price: SEO_PRICE_LINE,
    },
    faq: [
      { q: 'Can you show my past projects?', a: 'Yes. Project pages built from your own photos, with the scope and the town. No stock images.' },
      { q: 'Do I need SEO as well as a website?', a: `The website is what people land on. SEO is what moves it up the search results over time. Many contractors start with the site and add SEO once it is live. ${SEO_PRICE_LINE}` },
      { q: 'How much does a website for a contractor cost?', a: PRICE_ANSWER },
    ],
    guides: 'industries-contractors',
  },
  {
    slug: 'roofing',
    short: 'Roofers',
    name: 'Roofers',
    buildFor: 'roofers',
    metaTitle: 'Website Design & SEO for Roofers',
    metaDescription:
      'Websites and roofing SEO for roofing contractors: found when the leak starts, with repair, replacement and storm pages, proof up front and a fast path to the call.',
    card: 'Repairs, replacements and storm work. Found the moment the leak starts.',
    queries: ['roof repair near me', 'roof replacement natick', 'roof leak repair framingham', 'roofing contractor ma'],
    h1: ['Website design', 'for roofers.'],
    lede: 'For roofing contractors doing repairs, replacements and storm work. Found when the leak starts, trusted before the ladder goes up.',
    intro:
      'Roofing calls come in two kinds. A leak that needs someone this week, and a replacement that gets three quotes. Both start with a search. The repair customer calls whoever answers first. The replacement customer picks the roofer whose site shows real roofs, real reviews and a clear warranty.',
    problems: [
      ['The storm call goes to whoever looks ready first.', 'When water is coming through the ceiling, people call the first roofer who looks legitimate. A fast site with the number on top is how that’s you.'],
      ['Replacement quotes are decided before you arrive.', 'Homeowners compare roofers online first. Photos of finished roofs, the materials you use and your warranty set up the price conversation.'],
      ['Repairs, replacements and gutters share one page.', 'Each is its own search. A page for each puts you in front of every one of them.'],
    ],
    build: [
      ['Repair and replacement pages', 'Separate pages for leaks, repairs, full replacements, gutters and storm damage, each written for that search.'],
      ['Proof up front', 'Finished roofs, materials, warranty and license, where homeowners check before they call.'],
      ['A fast path to the call', 'Tap to call on every page and a quote request that asks for the address and the problem.'],
    ],
    subs: [
      ['Roof repair', 'Leaks and damage, with the call button first.'],
      ['Roof replacement', 'Materials, process and warranty, laid out plainly.'],
      ['Storm damage', 'Fast pages for the calls that can’t wait.'],
      ['Gutters', 'Installs, guards and repairs on their own page.'],
      ['Flat & rubber roofs', 'Low-slope and commercial work, for the people searching for it.'],
      ['Skylights & chimneys', 'The smaller jobs that lead to bigger ones.'],
    ],
    seo: {
      heading: 'Roofing SEO: be the roofer they find first.',
      lede: 'Roofing is one of the most competitive local searches there is, and paying for every click adds up fast. Roofing SEO is the ongoing work that earns the top spots instead.',
      points: [
        ['Pages for every roofing search', 'Repair, replacement, storm damage and gutters, each with its own page for each town you cover.'],
        ['The map results', 'Your Google Business Profile kept complete, with real roof photos, so you show up when someone searches nearby.'],
        ['Reviews and monthly reporting', 'A steady way to ask for reviews after each job, and a plain report each month on where you rank.'],
      ],
      price: SEO_PRICE_LINE,
    },
    faq: [
      { q: 'Can you add a page for storm damage?', a: 'Yes. Storm and leak pages are built to load fast on a phone and put the call button first.' },
      { q: 'Do I need roofing SEO as well as a website?', a: `The website is what people land on. SEO is what moves it up the search results over time, so you lean less on paid ads. ${SEO_PRICE_LINE}` },
      { q: 'How much does a website for a roofer cost?', a: PRICE_ANSWER },
    ],
    guides: 'industries-roofing',
  },
  {
    slug: 'plumbing',
    short: 'Plumbers',
    name: 'Plumbers',
    buildFor: 'plumbers',
    metaTitle: 'Website Design for Plumbers',
    metaDescription:
      'Websites for plumbing companies: fast emergency pages, a page for every job, and no missed calls. The call button under the thumb of someone standing in water.',
    card: 'Emergencies, water heaters and remodels. The number always in reach.',
    queries: ['plumber near me', 'emergency plumber natick', 'water heater replacement natick', 'drain cleaning framingham', 'plumber ashland ma'],
    h1: ['Website design', 'for plumbers.'],
    lede: 'For plumbing companies handling emergencies, installs and remodels. The call button under the thumb of someone standing in water.',
    intro:
      'Most plumbing calls start with a problem that can’t wait. Water on the floor, no hot water, a drain that won’t clear. The customer is on a phone and calls the first plumber who looks trusted and answers. Water heaters, remodels and repipes get compared more slowly. Your site has to handle both.',
    problems: [
      ['The emergency call goes to the first name.', 'A slow site with the number buried loses the call to the next result. Emergency pages should load fast and lead with the phone.'],
      ['Water heaters and remodels hide on one services page.', 'They’re separate searches with bigger tickets. Each deserves a page that answers the questions people ask before they call.'],
      ['Missed calls become someone else’s job.', 'When you’re under a sink, the phone rings out. A text back to missed callers keeps the job yours.'],
    ],
    build: [
      ['Emergency pages that load fast', 'Burst pipes, no hot water, clogged drains: short pages, the number first, built to load on a weak signal.'],
      ['A page for each job', 'Water heaters, drains, repipes, gas lines and remodel plumbing, one page each.'],
      ['No missed calls', 'Tap to call on every page, plus an automatic text back to anyone whose call you miss, if you add it.'],
    ],
    subs: [
      ['Emergency plumbing', 'Built for the call that can’t wait.'],
      ['Water heaters', 'Tank and tankless, repair and replacement.'],
      ['Drain cleaning', 'Clogs, camera inspections and sewer lines.'],
      ['Kitchen & bath plumbing', 'Fixtures and remodel work for homeowners and builders.'],
      ['Repiping', 'Old pipe replacements explained in plain words.'],
      ['Gas lines', 'Licensed gas work, with the license on the page.'],
    ],
    faq: [
      { q: 'Can the site send a text when I miss a call?', a: `Yes. ${MISSED_CALL_LINE}` },
      { q: 'Do I need a separate emergency page?', a: 'Yes. Emergency searches are their own searches, and the page should be short, fast and lead with the phone.' },
      { q: 'How much does a website for a plumber cost?', a: PRICE_ANSWER },
    ],
    guides: 'industries-plumbing',
  },
  {
    slug: 'hvac',
    short: 'HVAC',
    name: 'HVAC Companies',
    buildFor: 'HVAC companies',
    metaTitle: 'Website Design for HVAC Companies',
    metaDescription:
      'Websites for heating, cooling and heat pump contractors: a page for every season’s work, answers for big purchases, and maintenance plans people can sign up for.',
    card: 'Heating, cooling and heat pumps. Pages ready before the weather turns.',
    queries: ['ac repair near me', 'furnace repair framingham', 'heat pump installation ma', 'hvac company natick'],
    h1: ['Website design', 'for HVAC companies.'],
    lede: 'For heating, cooling and heat pump contractors. Busy in every season, when the site keeps up with what people search.',
    intro:
      'HVAC searches follow the weather. The first cold night brings furnace calls, the first heat wave brings AC calls, and heat pumps get researched all year. A homeowner with no heat calls the first company that looks ready. A homeowner pricing a heat pump reads everything. Your site needs pages for both.',
    problems: [
      ['Your site says “heating and cooling” and nothing else.', 'Furnace repair, AC repair, heat pumps and maintenance plans are separate searches. A page for each is how you show up.'],
      ['Heat pump buyers leave with questions.', 'They want to know about rebates, sizing and running costs. A page that answers them earns the estimate.'],
      ['Maintenance plans aren’t on the site.', 'A clear plan page turns one repair into a customer who calls you every season.'],
    ],
    build: [
      ['A page for every season’s work', 'Furnaces, boilers, AC, heat pumps and ductwork, each on its own page, ready before the weather turns.'],
      ['Answers for big purchases', 'Heat pump and system replacement pages that cover sizing, rebates and what to expect, so the estimate starts warm.'],
      ['Plans and fast calls', 'A maintenance plan sign-up and tap to call on every page.'],
    ],
    subs: [
      ['Furnaces & boilers', 'Repairs and replacements for the first cold night.'],
      ['Air conditioning', 'AC repair and installs for the first heat wave.'],
      ['Heat pumps', 'The questions buyers ask, answered before the visit.'],
      ['Ductless mini-splits', 'Room-by-room comfort, explained simply.'],
      ['Maintenance plans', 'Recurring customers, signed up online.'],
      ['Indoor air quality', 'Filters, humidity and ventilation.'],
    ],
    faq: [
      { q: 'Can the homepage change with the season?', a: 'Yes. It can lead with heating in winter and cooling in summer, while every service keeps its own page.' },
      { q: 'Can customers sign up for a maintenance plan online?', a: 'Yes. A plan page with a simple sign-up form, so the request lands with you.' },
      { q: 'How much does a website for an HVAC company cost?', a: PRICE_ANSWER },
    ],
    guides: 'industries-hvac',
  },
  {
    slug: 'electricians',
    short: 'Electricians',
    name: 'Electricians',
    buildFor: 'electricians',
    metaTitle: 'Website Design for Electricians',
    metaDescription:
      'Websites for residential and commercial electricians: license and insurance up front, a page for every job, and a separate path for builders and property managers.',
    card: 'Panels, EV chargers and rewires. License and insurance up front.',
    queries: ['electrician near me', 'ev charger installation natick', 'panel upgrade framingham', 'licensed electrician ma'],
    h1: ['Website design', 'for electricians.'],
    lede: 'For residential and commercial electricians. Licensed, insured and easy to call, on every page.',
    intro:
      'People don’t hire an electrician on price alone. They want someone licensed, careful and on time, because the work is behind the walls. A good site says that before the first call: the license number, the insurance, photos of clean panels, the reviews. Then it makes calling easy.',
    problems: [
      ['Your license number is nowhere to be found.', 'Homeowners check. Put it where they look, with your insurance, and you skip a question on every call.'],
      ['EV chargers and panel upgrades are buried.', 'They’re some of the most searched electrical jobs. Each deserves its own page.'],
      ['Builders can’t tell you do commercial work.', 'A page for contractors and property managers brings in steady work, not only one-off calls.'],
    ],
    build: [
      ['Trust on every page', 'License, insurance and real reviews where people look before they let you into the house.'],
      ['A page for each job', 'Panels, EV chargers, generators, lighting and rewires, one page each.'],
      ['Two kinds of customers', 'Homeowner pages, and a commercial page for builders and property managers with its own way to get in touch.'],
    ],
    subs: [
      ['Panel upgrades', 'The job behind most other jobs, explained.'],
      ['EV chargers', 'Home charger installs for new EV owners.'],
      ['Generators', 'Standby power, sized and installed.'],
      ['Lighting', 'Indoor, outdoor and recessed lighting.'],
      ['Rewiring', 'Older homes brought up to code.'],
      ['Commercial work', 'For builders, offices and property managers.'],
    ],
    faq: [
      { q: 'Where should my license number go?', a: 'In the header or footer of every page, and on the contact page, so nobody has to ask.' },
      { q: 'Can I have pages for both homeowners and builders?', a: 'Yes. Homeowner pages and a commercial page, each with its own message and form.' },
      { q: 'How much does a website for an electrician cost?', a: PRICE_ANSWER },
    ],
    guides: 'industries-electricians',
  },
  {
    slug: 'landscaping',
    short: 'Landscapers',
    name: 'Landscapers',
    buildFor: 'landscapers',
    metaTitle: 'Website Design for Landscapers',
    metaDescription:
      'Websites for landscaping, lawn care, hardscape and snow removal companies: pages for every season, before-and-after proof, and easy booking and rebooking.',
    card: 'Lawn care, hardscape and snow. A full schedule in every season.',
    queries: ['landscaping near me', 'lawn care ashland ma', 'patio installation natick', 'snow removal framingham'],
    h1: ['Website design', 'for landscapers.'],
    lede: 'For landscaping, lawn care, hardscape and snow removal companies. A site that keeps the schedule full in every season.',
    intro:
      'Landscaping work is local and seasonal. Spring cleanups, weekly mowing, a new patio, the first snow. Your customer searches the moment they need you and calls whoever looks trusted and close. The website should be that answer in every season.',
    problems: [
      ['Busy in May, quiet in November.', 'A page for each season’s services keeps you showing up as the work changes, so the slow months are less slow.'],
      ['Neighbors can’t tell you from the franchise.', 'Your own crew, trucks and finished jobs in real photos do more than stock images ever will.'],
      ['One-time jobs never come back.', 'A simple way to book the next visit or join a weekly schedule turns a single cleanup into a season of work.'],
    ],
    build: [
      ['Pages for every season', 'Spring cleanups, mowing, patios, fall cleanups and snow, each with its own page, so you show up for what people search right now.'],
      ['Before-and-after proof', 'Your own photos of the work and reviews from people a few streets over.'],
      ['Easy to book, easy to rebook', 'Tap to call, a quote form that asks for the address and the job, and a clear way to book the next visit.'],
    ],
    subs: [
      ['Landscape design', 'Plans and installs shown in real photos.'],
      ['Lawn care', 'Weekly mowing and treatments, booked online.'],
      ['Hardscape & patios', 'Patios, walls and walkways that sell the bigger jobs.'],
      ['Spring & fall cleanups', 'Seasonal pages, live before the season starts.'],
      ['Snow removal', 'Contracts and storm calls, ready before the first snow.'],
      ['Tree & shrub care', 'Pruning and removals, with insurance up front.'],
    ],
    faq: [
      { q: 'Can the site change with the seasons?', a: 'Yes. Each season’s services get their own page, and the homepage can lead with what you’re booking right now.' },
      { q: 'Can customers request a quote online?', a: 'Yes. A quote form that asks for the address and the job, plus tap to call on every page.' },
      { q: 'How much does a website for a landscaper cost?', a: PRICE_ANSWER },
    ],
    guides: 'industries-landscaping',
  },
  {
    slug: 'auto-repair',
    short: 'Auto Repair',
    name: 'Auto Repair Shops',
    buildFor: 'auto shops',
    metaTitle: 'Website Design for Auto Repair Shops',
    metaDescription:
      'Websites for auto repair, performance and parts shops: a page for every service, builds and reviews up front, and easy booking or parts enquiries.',
    card: 'Repairs, inspections and performance. Trust before the keys change hands.',
    queries: ['auto repair near me', 'brake repair framingham', 'state inspection natick', 'mechanic ashland ma'],
    h1: ['Website design', 'for auto repair shops.'],
    lede: 'For repair shops, performance and tuning shops and parts sellers. Show the work, the reviews and the bay before a customer hands over the keys.',
    intro:
      'Nobody picks a mechanic at random. They read reviews, look for photos of real work and check that the shop is close and open. Enthusiasts go further and want to see the builds, the parts and the people behind them. The site has to look like the shop knows exactly what it’s doing.',
    problems: [
      ['Customers can’t see inside the shop.', 'Photos of the bays, the team and finished work answer the question every new customer has: can I trust these people with my car?'],
      ['Your reviews live everywhere except your site.', 'Good reviews do more when they sit next to the service someone is reading about.'],
      ['Services are hard to find.', 'A page for each service, and a clear way to ask about a part, beats a single page that says “call us”.'],
    ],
    build: [
      ['A page for every service', 'Brakes, diagnostics, inspections and tuning, each with a page that answers the questions people ask before they book.'],
      ['Builds and reviews up front', 'Project galleries and real reviews, so enthusiasts and everyday drivers both see proof.'],
      ['Book, call or ask about a part', 'Tap to call, a booking request, or a parts enquiry that captures the car and the part number.'],
    ],
    subs: [
      ['General repair', 'The services people search for, one page each.'],
      ['Brakes & suspension', 'Common jobs with clear booking.'],
      ['Inspections', 'State inspection hours and walk-in details.'],
      ['Performance & tuning', 'Builds shown the way enthusiasts want to see them.'],
      ['Parts', 'Parts listed and easy to ask about.'],
      ['Detailing & body work', 'Before-and-after photos that make the price easy to say yes to.'],
    ],
    faq: [
      { q: 'Can you show my builds and project photos?', a: 'Yes. Project galleries are part of the build, using your own photos of your own work.' },
      { q: 'Can customers book a service online?', a: 'Yes. A booking request that captures the car and the job, plus tap to call on every page.' },
      { q: 'How much does a website for an auto repair shop cost?', a: PRICE_ANSWER },
    ],
    guides: 'industries-auto-repair',
  },
  {
    slug: 'retail',
    short: 'Boutiques & Retail',
    name: 'Boutiques & Retail',
    buildFor: 'boutiques',
    metaTitle: 'Website Design for Boutiques & Retail Shops',
    metaDescription:
      'Websites and online stores for boutiques, gift shops and local retailers: a site with your look, local search for walk-ins, and a store when you’re ready.',
    card: 'Boutiques and local shops. Online, it should feel like the store.',
    queries: ['boutique near me', 'women’s boutique natick', 'gift shop framingham', 'local jewelry store ma'],
    h1: ['Website design', 'for boutiques.'],
    lede: 'For boutiques, gift shops and local retailers. Get found nearby, show the collection, and sell online when you’re ready.',
    intro:
      'People find a boutique the way they find a restaurant: a search, a few photos, a decision. If the website feels nothing like the store, they keep scrolling. The site should carry the same care you put into the window display, and make it easy to visit or to buy.',
    stats: [
      { value: SITE_TIER.oneTime ?? 0, prefix: '$', label: 'starting price for a site, written on the Services page' },
      { value: STORE_TIER.oneTime ?? 0, prefix: '$', label: 'starting price for an online store' },
      { value: 1, label: 'point of contact from the first call to launch' },
    ],
    problems: [
      ['The website doesn’t feel like the store.', 'A template with stock photos tells shoppers nothing about why your shop is worth the drive.'],
      ['Nearby shoppers can’t find you.', 'Local search, hours and directions done right turn “boutique near me” into a visit.'],
      ['You can’t sell when the doors are closed.', 'An online store, when you want one, lets the collection sell at 10pm on a Sunday.'],
    ],
    build: [
      ['A site with your look', 'Your colors, your photos and your voice, so the site feels like walking in.'],
      ['Local search for walk-ins', 'Hours, directions and the searches nearby shoppers make, kept accurate.'],
      ['An online store when you’re ready', 'Start with a showcase, then add a store with your products, checkout and shipping.'],
    ],
    subs: [
      ['Clothing boutiques', 'New arrivals shown the way they look in the shop.'],
      ['Gift & home shops', 'Seasonal picks that bring people through the door.'],
      ['Jewelry', 'Close-up photos and a simple way to ask about a piece.'],
      ['Beauty & salons', 'Services, prices and booking in one place.'],
      ['Specialty food', 'Products, pickup and delivery details.'],
      ['Pet shops', 'Products and services for regulars.'],
    ],
    faq: [
      { q: 'Can I start with a site and add a store later?', a: `Yes. Start with a showcase site and add an online store when you’re ready. Stores start at ${STORE_PRICE}.` },
      { q: 'Will it show my real products?', a: 'Yes. Your own product photos and descriptions, never stock images.' },
      { q: 'How much does a website for a boutique cost?', a: `${SITE_TIER.name} is ${SITE_PRICE} and ${SYSTEM_TIER.name} is ${SYSTEM_PRICE}, one time. Online stores start at ${STORE_PRICE}. Hosting comes with a Care plan, from ${CARE_PRICE}.` },
    ],
    guides: 'industries-retail',
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((x) => x.slug === slug);
}

export const INDUSTRIES_HUB = {
  eyebrow: 'INDUSTRIES',
  h1: ['Websites built for', 'the work you do.'],
  lede: 'Your customers search for a plumber, a roofer or a mechanic right when they need one. Each industry gets a site built around the searches its customers make and the way they decide.',
  whyHeading: 'Why one site doesn’t fit every business.',
  whyBig:
    'A plumber’s customer is standing in a flooded basement. A boutique’s customer is browsing on a Sunday afternoon. They need different websites, and the one that understands its customer gets the call.',
  whySmall:
    'Knowing the industry means skipping the basics and building what works: the pages, the proof and the calls to action your customers actually respond to. No explaining why reviews matter, or why the phone number belongs at the top.',
  closeHeading: ['Don’t see', 'your industry?'],
  closeText: 'If a phone call or a visit is the goal, the same approach works. Tell me what you do, and I’ll tell you straight how I’d build it.',
} as const;

export const INDUSTRY_CLOSE = {
  heading: ['Ready for a website that', 'brings the calls in?'],
  text: 'Book a free 15-minute call. Tell me the work you want more of, and I’ll tell you what your site needs to win it.',
} as const;

export type WorkStatus = 'LIVE' | 'BUILT' | 'DEMO';

/** Every real site, labeled honestly. Images live in public/work. */
export const WORK: readonly { slug: string; status: WorkStatus; meta: string; name: string; where: string }[] = [
  { slug: 'emanuel-blueboard', status: 'LIVE', meta: 'Plastering', name: 'Emanuel Blueboard Corporation', where: 'emanuelblueboardcorp.com' },
  { slug: 'master-tile', status: 'LIVE', meta: 'Tile installation', name: 'Master Tile Installation', where: 'mastertileinstallation.com' },
  { slug: 'lj-landscaping', status: 'LIVE', meta: 'Landscaping', name: 'L&J Landscaping', where: 'landjlandscapingma.com' },
  { slug: 'eurotech-motorsports', status: 'BUILT', meta: 'Motorsports · production build', name: 'Eurotech Motorsports', where: 'not yet live' },
  { slug: 'fortes-parts', status: 'DEMO', meta: 'Auto parts · demo', name: 'Forte’s Parts Connection', where: 'demo build' },
  { slug: 'chaubandi-boutique', status: 'DEMO', meta: 'Boutique · demo', name: 'Chaubandi Boutique', where: 'demo build' },
];
