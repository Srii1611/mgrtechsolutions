import { describe, it, expect } from 'vitest';
import { TOWNS, getTown } from './towns';
import { INDUSTRIES } from './industries';

describe('TOWNS', () => {
  it('has the three launch towns', () => {
    expect(TOWNS.map((t) => t.slug)).toEqual(['framingham-ma', 'natick-ma', 'ashland-ma']);
  });

  it('finds a town by slug and nothing else', () => {
    expect(getTown('natick-ma')?.name).toBe('Natick');
    expect(getTown('boston-ma')).toBeUndefined();
  });

  it('names the town in the title, h1 and first query', () => {
    for (const t of TOWNS) {
      expect(t.metaTitle).toContain(`${t.name}, MA`);
      expect(t.h1.join(' ')).toContain(t.name);
      expect(t.queries[0].toLowerCase()).toContain(t.name.toLowerCase());
    }
  });

  it('is not a doorway page: no two towns share an intro, point or answer', () => {
    const seen = new Set<string>();
    for (const t of TOWNS) {
      for (const text of [t.intro, t.lede, ...t.local.map(([, p]) => p), ...t.faq.map((f) => f.a)]) {
        if (text.includes('$')) continue; // the shared price answer is allowed
        expect(seen.has(text), text).toBe(false);
        seen.add(text);
      }
    }
  });

  it('only links trades that have a page', () => {
    const slugs = new Set(INDUSTRIES.map((x) => x.slug));
    for (const t of TOWNS) for (const s of t.trades) expect(slugs.has(s), s).toBe(true);
  });

  it('never types a price: prices come from prices.ts', () => {
    const typed = /\$\s?\d/;
    for (const t of TOWNS) {
      const { faq, ...rest } = t;
      expect(JSON.stringify(rest)).not.toMatch(typed);
      for (const f of faq) if (!f.fromPrices) expect(f.a).not.toMatch(typed);
    }
  });
});
