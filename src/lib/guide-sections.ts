/**
 * The "Inside this guide" list on blog cards: a post's own section headings,
 * so a reader can see what a guide covers before opening it.
 *
 * Pure (no fs), so client components and tests can use it.
 */

type Heading = { depth: 2 | 3; text: string };

/** Closing sections say nothing about what a guide covers. */
const WRAP_UP =
  /^(the bottom line|bottom line|conclusion|final thoughts|wrapping up|the payoff|quick checklist|next steps|faq|frequently asked questions|summary|key takeaways)\b/i;

/** "Mistake 1: Treating…" reads as "Treating…" on a card; the list numbers itself. */
const NUMBERED_PREFIX =
  /^(mistake|category|step|reason|tip|part|phase|week|month|rule|sign|section|idea|question|myth)\s*\d+\s*[:.)–—-]\s*/i;

export const SECTIONS_SHOWN = 3;

export function guideSections(headings: Heading[]): { sections: string[]; total: number } {
  const top = headings.filter((h) => h.depth === 2);
  const sections = top
    .map((h) => h.text.replace(/^\d+[.)]\s+/, '').replace(NUMBERED_PREFIX, '').replace(/^["“](.+)["”]$/, '$1').trim())
    .filter((text) => text && !WRAP_UP.test(text))
    .slice(0, SECTIONS_SHOWN);
  return { sections, total: top.length };
}
