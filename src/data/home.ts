/**
 * Homepage copy. Every word the homepage renders lives here so content edits
 * never require touching markup (spec §3).
 *
 * Positioning rule (spec §4): nothing here may claim the company is one
 * person. First person singular is fine where Srii speaks to the reader.
 */
import { LAUNCH } from '@/data/prices';

/** S1 — Hero */
export const HERO = {
  eyebrow: 'MGRTECH SOLUTIONS · ASHLAND, MA',
  /**
   * The previous headline — "Your competitors aren't better. / They're just
   * easier to find." — was replaced on 3 Sep 2026. It is not a copyright
   * problem (too short to protect) but at least three competing agencies run
   * the same construction almost verbatim, so the most prominent sentence on
   * the site was the house style of the local-SEO category.
   *
   * What replaces it was already the strongest writing on the page, buried in
   * the lede. A web search for it returns no matches anywhere: it is the
   * owner's own line, it names the reader's actual experience rather than
   * making an abstract claim, and the three-beat rhythm carries display type.
   */
  headline: "You've paid for a website before.",
  headlineAccent: 'It looked fine. It never rang.',
  lede:
    'I build hand-coded websites for MetroWest businesses that are engineered to do one thing: turn nearby searches into phone calls.',
  secondaryCta: 'See the results',
} as const;

/**
 * S2 — Services, in the order the phone needs them.
 *
 * Restructured on 14 Sep 2026 from three outcome stages (Get Found / Get
 * Chosen / Get Followed Up) into five named services, so a visitor sees what
 * we actually sell without decoding a metaphor. The layout, the pinned phone
 * scenes, the beam and the hinge are unchanged; the existing copy moved under
 * the service it describes, and each stage was cut to two paragraphs.
 *
 * Every statistic below was traced to a primary source on 2 Sep 2026 and each
 * stage renders its `sources`, the same way OBJECTIONS does. Google Ads and
 * Social Media carry no figures, because none of the traced research is about
 * them: their `sources` are empty and the attribution line is not rendered.
 * Their copy is taken from `seo-packages.ts` and `social-packages.ts`, and
 * deliberately quotes no prices — PRICING says ads and social are quoted on
 * the call.
 *
 * Removed in the 2 Sep pass, and not to be reinstated without new evidence:
 *   - "The map box shows up in roughly 93% of those searches" (Moz). True, but
 *     it sat two clauses from SOCi's unrelated "93% more actions" and the
 *     collision read as a copy-paste error. The 44%-of-clicks figure carries
 *     the argument on its own.
 *   - "Two thirds of people are more likely to hire a contractor who has a
 *     real website." Misstated its source, which measured homeowners more
 *     likely to CALL a contractor whose PRICING is on the website. The
 *     corrected figure now lives in PRICING, where it is evidence for
 *     publishing prices.
 *   - "Only about 7% of businesses actually manage it" (Drift, 2017). Real,
 *     but the sample was 433 B2B SaaS companies — wrong population for trades.
 *     411 Locals already makes the point on the right one.
 *
 * The 27% / 38% conflict with OBJECTIONS item 05 is resolved there, by naming
 * the sample behind each figure rather than dropping either one.
 */
export const STAGES = {
  eyebrow: '— WHAT WE BUILD, IN ORDER',
  headline:
    'Five things have to work before your phone rings. Most businesses only pay for one of them.',
  intro:
    "A website people trust. SEO and ads that put it in front of people searching today. Follow-up fast enough that they don't call someone else. Content that proves you're busy and real. Skip one and the rest leak — a site nobody finds is a brochure, a site people find but don't trust is a bounce, and a site that gets you calls you never answer is just an expensive way to feed your competitors.",
  introSecondary: "Here's what each one is in plain English. Each has its own page with the full detail.",

  /** The hinge. Full-bleed accent band, sits between stages 03 and 04. */
  hinge: {
    line1: 'Almost every website stops here.',
    line2: "That's why they still don't ring.",
  },

  stages: [
    {
      index: '01',
      label: 'WEBSITE DESIGN & DEVELOPMENT',
      href: '/services/website-design',
      linkLabel: 'See the Website Design page',
      icon: 'MonitorSmartphone',
      headline: "A website that's an asset, not a brochure.",
      body: [
        "Someone finds you sitting next to two competitors, and the comparison happens fast — people form an impression of a website in well under a second, and most of that impression is design and load speed before they've read a word. That's why every site is hand-coded: no templates, no page builders, no rented themes.",
        'But looking good is only half of it. 97% of consumers read reviews for local businesses. 68% won’t use one rated under four stars. 47% won’t use one with fewer than 20 reviews. For a homeowner about to let a stranger into their house, your site and your reviews are the background check.',
      ],
      buildLabel: 'What we build',
      build: [
        'Custom design, hand-coded — no templates, no page builders, and under two seconds to load on a phone',
        "Real photographs of your work — your jobs, your trucks, your crew, not stock images of someone else's",
        "Services listed plainly, with what's included and a real price range where you're willing to give one",
        'Live Google reviews pulled onto the page, updating themselves, not screenshots from 2022',
        'Licence number, insurance, and years in business visible without scrolling',
        'Tap-to-call in reach on every screen, every page',
      ],
      costLabel: 'What it costs you to skip this',
      cost: 'You generate the traffic and your competitor books the job.',
      sources: ['BrightLocal: Local Consumer Review Survey 2026 (1,002 US adults)'],
    },
    {
      index: '02',
      label: 'SEO',
      href: '/services/seo',
      linkLabel: 'See the SEO page',
      icon: 'MapPin',
      headline: "If you're not in the map box, you're not in the running.",
      body: [
        'When someone two towns over pulls out their phone and searches "drywall contractor near me," Google doesn\'t show them ten blue links. It shows a map with three businesses pinned to the top. That box is where the decision starts, and for most people it\'s where it ends.',
        'Nearly half of all Google searches are looking for something local, and the map box takes about 44% of the clicks on them — more than the organic results and the paid ads combined. Businesses inside it get 126% more traffic and 93% more calls, clicks and direction requests than the businesses ranked just below at positions four through ten. Being on page one isn’t the goal. Being in the box is.',
      ],
      buildLabel: 'What we build',
      build: [
        'Google Business Profile set up correctly — legal name, right primary and secondary categories, verified address, service areas mapped to the towns you actually work in',
        "A dedicated page for each of those towns, so you're relevant in more than one map",
        'Site speed and structure Google can crawl in a single pass',
        'Your name, address and phone number identical across every directory that feeds Google',
        'Service pages and articles written around what your customers actually search — not vanity keywords',
      ],
      costLabel: 'What it costs you to skip this',
      cost: 'You pay for ads to rent traffic you should be getting for free, or you stay entirely dependent on referrals and hope they keep coming.',
      sources: [
        'Google — share of searches with local intent',
        'SOCi — local pack traffic and actions vs. positions 4–10',
      ],
    },
    {
      index: '03',
      label: 'GOOGLE ADS & PPC',
      href: '/services/google-ads',
      linkLabel: 'See the Google Ads page',
      icon: 'Megaphone',
      headline: "SEO earns the map box over months. Ads put you in front of this week's searches.",
      body: [
        "SEO and content compound — most businesses see real movement in rankings and traffic over three to six months, not weeks. Ads can generate leads within days of launching, because you're paying for placement rather than waiting to earn it. The two work together, not as a replacement for each other.",
        "What makes ads pay is alignment. The keyword someone searches, the ad they see, and the page they land on all have to say the same thing. Misalignment between those three is where most wasted ad spend comes from, and it's the first thing we fix.",
      ],
      buildLabel: 'What we build',
      build: [
        'Keyword and competitor research, and a campaign structure where your keyword, ad, and landing page all match',
        'Conversion tracking for calls, forms, and sales — not just clicks and impressions',
        'Search terms reviewed every month, cutting the keywords that waste money',
        'Meta Ads (Facebook & Instagram) alongside Google, with the message matched to how warm each audience is',
        'Ad accounts in your name, paid directly to Google and Meta, with no markup on your ad spend',
      ],
      costLabel: 'What it costs you to skip this',
      cost: 'You wait months for SEO to build while the people searching for your service this week call whoever showed up first.',
      sources: [],
    },
    {
      index: '04',
      label: 'AI AUTOMATION',
      href: '/services/ai-automation',
      linkLabel: 'See the AI Automation page',
      icon: 'PhoneCall',
      headline: "The lead you already paid to earn is the one you're most likely to lose.",
      body: [
        'Small businesses answer only about 38% of the calls that come in. The other six in ten go to voicemail or nowhere at all. Voicemail doesn’t save you either — more than 80% of callers hang up without leaving one, and roughly 85% of people whose call goes unanswered never call back. They call the next business on the list. Your marketing worked perfectly and you still lost the job.',
        'Web forms are worse, because the clock is faster than anyone expects. Getting back to a new lead within five minutes makes you 100 times more likely to reach that person and 21 times more likely to qualify them than waiting thirty. The first business to respond usually wins — not the cheapest one, not the best one. The first one.',
      ],
      buildLabel: 'What we build',
      build: [
        "Forms that arrive on your phone as a text message, not an email you'll open at nine at night",
        "An instant auto-reply, so the person knows within seconds they reached a real business that's awake",
        "Missed-call text-back: every call you can't pick up gets a message before the caller has finished dialling your competitor",
        'AI follow-up that asks the basic qualifying questions and books the estimate while you’re still working',
        'Every call and inquiry logged in one place, so nothing dies quietly between your phone, your inbox and your truck console',
      ],
      costLabel: 'What it costs you to skip this',
      cost: 'You spend real money making the phone ring, then miss six out of every ten calls it makes.',
      sources: [
        '411 Locals (2024): 85 businesses across 58 industries',
        'Forbes / RingCentral, Hiya, Marchex: voicemail abandonment',
        'MIT / InsideSales: Lead Response Management study (Oldroyd, 2007)',
      ],
    },
    {
      index: '05',
      label: 'SOCIAL MEDIA & CONTENT',
      href: '/services/social-media',
      linkLabel: 'See the Social Media page',
      icon: 'Camera',
      headline: 'Your crew already does the impressive part. We make sure people see it.',
      body: [
        "For a trades business, social is where trust gets built before anyone picks up the phone. A homeowner comparing two roofers will look both up — and one of them has job-site reels, before-and-afters, and a post from this week, while the other hasn't posted since last spring. That gap decides more calls than most owners realise.",
        "The hard part isn't knowing that — it's finding time to shoot and post while running crews all week. That's the part we take over: we show up to the site, capture the work, and handle everything from there.",
      ],
      buildLabel: 'What we build',
      build: [
        'On-site shoots at your real jobs, turned into videos and images every month',
        'Captions written for every post',
        'Scheduling and publishing handled for you',
        'Community management — comments and messages answered',
      ],
      costLabel: 'What it costs you to skip this',
      cost: "A homeowner looks you up, finds a feed that hasn't posted since spring, and calls the business that posted this week.",
      sources: [],
    },
  ],

  closer: [
    'The website makes people pick you. SEO and ads bring them to you. AI automation makes sure you’re the one who actually gets back to them. Content keeps you looking like the busy, trusted business you are.',
    'Most agencies sell you one of these and leave you to stitch the rest together from four other vendors — which is exactly why so many businesses have a website they paid good money for and a phone that doesn’t ring. We plan all five together, with one point of contact, because each one only pays off when the others are doing their job.',
  ],
  cta: 'See where you stand right now: a free 10-minute audit of your map ranking, your website, and how long you actually take to respond.',
} as const;

/** S3 — Work. The five projects on the live site (decided 2026-12-04): 3 live, 1 in production, 1 demo. */
export const WORK = {
  eyebrow: '— PROOF, NOT PROMISES',
  headline: 'Real sites. Real labels.',
  headlineAccent: 'No stock portfolio theater.',
  lede:
    "Three of these are live client sites, one is in production, one is a demo built to show the approach. You'll never have to guess which is which.",
  legend:
    'LIVE = A REAL CLIENT’S REAL SITE · PRODUCTION = DEPLOYED AND IN PROGRESS, NOT YET A CLIENT’S LIVE SITE · DEMO = BUILT TO SHOW THE APPROACH',
  projects: [
    {
      image: '/work/emanuel-blueboard.webp',
      live: true,
      name: 'Emanuel Blueboard Corporation',
      category: 'PLASTERING & BLUEBOARD · FRAMINGHAM, MA',
      outcome:
        'Rebuilt from a one-page brochure into a site that answers every question a homeowner asks before calling.',
    },
    {
      image: '/work/master-tile.webp',
      live: true,
      name: 'Master Tile Installation',
      category: 'TILE & STONE · FRAMINGHAM, MA',
      outcome:
        'Gallery-first design: the work does the selling, the phone number does the closing.',
    },
    {
      image: '/work/lj-landscaping.webp',
      live: true,
      name: 'L&J Landscaping',
      category: 'LANDSCAPING · METROWEST MA',
      outcome: 'Seasonal services structured so Google understands every one of them.',
    },
    {
      image: '/work/eurotech-motorsports.webp',
      live: false,
      name: 'Eurotech Motorsports',
      category: 'EUROPEAN AUTO · NATICK, MA',
      outcome: 'Demo: dark, fast, service-menu layout for a performance shop.',
    },
    {
      image: '/work/fortes-parts.webp',
      live: false,
      name: "Forte's Parts Connection",
      category: 'AUTO PARTS E-COMMERCE · FRAMINGHAM, MA',
      outcome: 'Demo: a parts catalogue structured so search engines can read every category.',
    },
  ],
} as const;

/**
 * Process, as one strip (home trim, 2026-12-04). The full timeline lives on
 * the Website Design page (#how). The 11 questions moved to /faq and the
 * comparison table lives on the Website Design page.
 */
export const PROCESS_STRIP = {
  eyebrow: '— YOUR PART: 90 MINUTES',
  heading: 'You run your business. We build the site.',
  steps: [
    { time: '60 min', label: 'One conversation about your business' },
    { time: '15 min', label: 'Review a working preview' },
    { time: '15 min', label: 'Final review before launch' },
  ],
  finish: `Live in ${LAUNCH.standard}`,
  link: { href: '/services/website-design#how', label: 'See the full timeline' },
} as const;

/**
 * S11 — Pricing preview. The prices themselves come from src/data/prices.ts
 * (PricingPreview reads the website tiers by id); only the copy lives here.
 */
export const PRICING = {
  eyebrow: '— PRICING, ON THE TABLE',
  lede:
    `Prices, published. The Site and The System are one-time prices and launch in ${LAUNCH.standard}. Work outside what we agree is always quoted first: no hourly meters, no surprise invoices.`,
  cta: 'Build your plan and see the total',
  /**
   * Published pricing is a differentiator, so the number that justifies it
   * sits here rather than in the STAGES website stage, where it previously appeared in a
   * misstated form ("two thirds more likely to hire a contractor who has a
   * real website"). The survey measures pricing on the site, not the site.
   */
  proof:
    'Roughly four in five homeowners say they’re more likely to call a contractor whose pricing is on the website. That’s why ours is.',
  proofSource: 'Roofing Contractor: 2025 Homeowner Survey (roofing-specific)',
  /** One card per website tier. `id` is a tier id in prices.ts. */
  plans: [
    { id: 'site', tagline: 'A hand-coded website built to be found and chosen.' },
    { id: 'system', tagline: 'The site plus the content and follow-up that make it ring.' },
    { id: 'custom', tagline: 'Your existing site, taken apart and rebuilt properly, or a custom build.' },
  ],
} as const;

/** S13 — Dual close */
export const DUAL_CLOSE = {
  eyebrow: '— TWO WAYS TO START',
  callHeading: 'Call and ask anything.',
  callBody:
    "You reach the person who'd build your site. No sales script, no switchboard, no pressure. If I'm not the right fit, I'll say so.",
  reviewHeading: 'Get a free site review.',
  reviewBody:
    "Send me your website's address. I'll send back a short, honest look at the 3 things most likely costing you calls, free, no strings, no follow-up spam.",
} as const;
