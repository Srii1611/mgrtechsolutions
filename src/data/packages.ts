import type { Selection } from '@/lib/package';

/**
 * Suggested starting packages for the package builder, one per industry page
 * (approved by Srii, 2026-12-04). Always shown as "suggested", never as what a
 * trade buys: they are recommendations based on how each trade gets its calls,
 * not data about other clients. Tier ids come from src/data/prices.ts.
 */
export interface TradePackage {
  selection: Selection;
  /** One sentence on why this package fits, shown on the industry page. */
  why: string;
}

/** The default when /pricing is opened without a selection: a website plus Care. */
export const STARTER: Selection = { website: 'system', care: 'care' };

/** Keyed by industry slug (src/data/industries.ts). */
export const TRADE_PACKAGES: Record<string, TradePackage> = {
  plumbing: {
    selection: { website: 'system', care: 'care', ai: 'missed-call', seo: 'map-pack' },
    why: 'A fast site, a text back when you miss a call, and a place in the map results.',
  },
  hvac: {
    selection: { website: 'system', care: 'care', ai: 'missed-call', seo: 'map-pack' },
    why: 'Emergency calls and seasonal rushes: a text back when you miss a call, and a place in the map results.',
  },
  electricians: {
    selection: { website: 'system', care: 'care', seo: 'map-pack' },
    why: 'A fast site and a place in the map results, where most nearby searches end.',
  },
  roofing: {
    selection: { website: 'system', care: 'care', seo: 'local-growth', ads: 'one-platform' },
    why: 'Roofing searches are competitive and spike after storms: SEO for the long run, ads for the rush.',
  },
  contractors: {
    selection: { website: 'system', care: 'care', seo: 'local-growth' },
    why: 'A site that shows your projects, plus SEO for the bigger, slower searches.',
  },
  landscaping: {
    selection: { website: 'system', care: 'care', social: 'basic' },
    why: 'Your work sells on photos, so the site comes with regular social posts.',
  },
  'auto-repair': {
    selection: { website: 'system', care: 'care', ai: 'missed-call', seo: 'map-pack' },
    why: 'Most jobs start with a call or a map search: a text back when you miss a call, and a place in the map results.',
  },
  retail: {
    selection: { store: 'store', social: 'basic' },
    why: 'An online store, quoted on a call, with regular social posts to bring people to it.',
  },
};
