import { PRICES, money, perMonth, type PriceTier } from '@/data/prices';

/**
 * The package builder's math (/pricing and every industry page). Pure
 * functions, no React. Every number comes from src/data/prices.ts.
 *
 * Rules (decided with Srii, 2026-12-04):
 *  - Up front and per month are the two totals; year one is up front + 12 months.
 *  - "from" tiers are quoted on a call and never added to a total.
 *  - A store's Commerce care is a fixed monthly fee, so it is added even though
 *    the store build itself is quoted.
 *  - The ads Jumpstart is charged once, for one platform or both.
 *  - Ad spend is paid to Google and Meta directly and is never included.
 *  - No bundle discount.
 */

export type GroupKey = 'website' | 'care' | 'seo' | 'ads' | 'social' | 'ai' | 'store';
export type Selection = Partial<Record<GroupKey, string>>;

export interface BuilderGroup {
  key: GroupKey;
  title: string;
  meta: string;
  /** Label of the "leave it out" option. */
  none: string;
  note?: string;
  tiers: readonly PriceTier[];
}

export const GROUPS: readonly BuilderGroup[] = [
  { key: 'website', title: 'Website', meta: 'One-time', none: 'I have a site', tiers: PRICES.website.tiers },
  {
    key: 'care',
    title: 'Care plan',
    meta: 'Monthly · hosting included',
    none: 'No plan',
    note: 'Keeps the site hosted, updated and fixed.',
    tiers: PRICES.care.tiers,
  },
  {
    key: 'seo',
    title: 'Local SEO',
    meta: `Monthly · ${money(PRICES.seo.setup)} setup once`,
    none: 'Not now',
    tiers: PRICES.seo.tiers,
  },
  {
    key: 'ads',
    title: 'Google & Meta ads',
    meta: `Monthly · ${money(PRICES.ads.jumpstart)} Jumpstart once`,
    none: 'Not now',
    note: 'Ad spend is paid to Google and Meta directly. It is not in these totals.',
    tiers: PRICES.ads.tiers,
  },
  { key: 'social', title: 'Social media', meta: 'Monthly · on-site shoots', none: 'Not now', tiers: PRICES.social.tiers },
  {
    key: 'ai',
    title: 'AI automation',
    meta: 'Setup + monthly',
    none: 'Not now',
    note: 'Works with your current site.',
    tiers: PRICES.ai.tiers,
  },
  {
    key: 'store',
    title: 'Online store',
    meta: 'Your platform or Medusa · quoted',
    none: 'No store',
    note: `Every store includes ${PRICES.commerce.care.name} at ${perMonth(PRICES.commerce.care.monthly ?? 0)}, which is added to the monthly total.`,
    tiers: PRICES.commerce.tiers,
  },
];

const GROUP_BY_KEY = new Map(GROUPS.map((g) => [g.key, g]));

/** Query-string name for each group: /pricing?site=system&care=care. */
export const PARAM: Record<GroupKey, string> = {
  website: 'site',
  care: 'care',
  seo: 'seo',
  ads: 'ads',
  social: 'social',
  ai: 'ai',
  store: 'store',
};

export interface Cost {
  /** One-time amount added to "up front". */
  up: number;
  /** Monthly amount added to "per month". */
  mo: number;
  /** Quoted on a call: shown, never summed (except a store's fixed care fee, in `mo`). */
  quoted: boolean;
}

/** What one tier adds to the totals. */
export function costOf(key: GroupKey, t: PriceTier): Cost {
  if (key === 'store') return { up: 0, mo: PRICES.commerce.care.monthly ?? 0, quoted: true };
  if (t.from) return { up: 0, mo: 0, quoted: true };
  let up = t.oneTime ?? 0;
  if (key === 'seo') up += PRICES.seo.setup;
  if (key === 'ads') up += PRICES.ads.jumpstart;
  return { up, mo: t.monthly ?? 0, quoted: false };
}

/** The price as one short line: monthly plus setup, a "from" price, or setup plus monthly. */
export function optionPrice(key: GroupKey, t: PriceTier): string {
  const from = t.from ? 'from ' : '';
  const monthly =
    t.monthly !== undefined
      ? t.monthlyTo !== undefined
        ? `${money(t.monthly)}–${money(t.monthlyTo)}/mo`
        : perMonth(t.monthly)
      : undefined;
  if (key === 'seo') return `${monthly} + ${money(PRICES.seo.setup)} setup`;
  if (key === 'ads') return `${monthly} + ${money(PRICES.ads.jumpstart)} Jumpstart`;
  if (key === 'store') return `${from}${money(t.oneTime ?? 0)} + ${perMonth(PRICES.commerce.care.monthly ?? 0)} care`;
  if (t.oneTime !== undefined && monthly) return `${from}${money(t.oneTime)} setup + ${monthly}`;
  if (t.oneTime !== undefined) return `${from}${money(t.oneTime)}`;
  return monthly ?? '';
}

export function tierIn(key: GroupKey, id: string | undefined): PriceTier | undefined {
  if (!id) return undefined;
  return GROUP_BY_KEY.get(key)?.tiers.find((t) => t.id === id);
}

export interface Line {
  key: GroupKey;
  name: string;
  price: string;
}

export interface Totals {
  upfront: number;
  monthly: number;
  yearOne: number;
  /** Tiers counted in the totals. */
  lines: Line[];
  /** Tiers quoted on a call (shown, not summed). */
  quoted: Line[];
  hasAds: boolean;
  empty: boolean;
}

export function totals(sel: Selection): Totals {
  let upfront = 0;
  let monthly = 0;
  const lines: Line[] = [];
  const quoted: Line[] = [];
  for (const g of GROUPS) {
    const t = tierIn(g.key, sel[g.key]);
    if (!t) continue;
    const c = costOf(g.key, t);
    upfront += c.up;
    monthly += c.mo;
    // Ads tier names ("One platform") don't say what they are on their own.
    const name = g.key === 'ads' ? `Ads, ${t.name.charAt(0).toLowerCase()}${t.name.slice(1)}` : t.name;
    const line = { key: g.key, name, price: optionPrice(g.key, t) };
    if (c.quoted) quoted.push(line);
    else lines.push(line);
  }
  return {
    upfront,
    monthly,
    yearOne: upfront + monthly * 12,
    lines,
    quoted,
    hasAds: Boolean(tierIn('ads', sel.ads)),
    empty: lines.length === 0 && quoted.length === 0,
  };
}

/** Read a selection from query params, keeping only tier ids that exist. */
export function parseSelection(params: Record<string, string | string[] | undefined>): Selection {
  const sel: Selection = {};
  for (const g of GROUPS) {
    const raw = params[PARAM[g.key]];
    const id = Array.isArray(raw) ? raw[0] : raw;
    if (tierIn(g.key, id)) sel[g.key] = id;
  }
  return sel;
}

/** "site=system&care=care", in group order. */
export function toQuery(sel: Selection): string {
  const q = new URLSearchParams();
  for (const g of GROUPS) {
    const id = sel[g.key];
    if (tierIn(g.key, id) && id) q.set(PARAM[g.key], id);
  }
  return q.toString();
}

/** The message pre-filled on the contact form when someone sends a package. */
export function packageMessage(sel: Selection): string {
  const t = totals(sel);
  if (t.empty) return '';
  const picked = [...t.lines, ...t.quoted].map((l) => `${l.name} (${l.price})`).join(', ');
  return `I'd like to talk about this package: ${picked}. Shown total: ${money(t.upfront)} up front and ${perMonth(t.monthly)}.`;
}
