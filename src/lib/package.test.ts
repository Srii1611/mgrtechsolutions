import { describe, expect, it } from 'vitest';
import { GROUPS, packageMessage, parseSelection, tierIn, toQuery, totals } from './package';
import { STARTER, TRADE_PACKAGES } from '@/data/packages';
import { INDUSTRIES } from '@/data/industries';

describe('package totals', () => {
  // Approved packages at the Dec 4 2026 prices ($199 SEO setup, one $199 ads Jumpstart).
  const approved: Record<string, [number, number]> = {
    plumbing: [1397, 407],
    hvac: [1397, 407],
    electricians: [1198, 328],
    roofing: [1397, 877],
    contractors: [1198, 578],
    landscaping: [999, 578],
    'auto-repair': [1397, 407],
    retail: [0, 648],
  };

  for (const [slug, [up, mo]] of Object.entries(approved)) {
    it(`${slug}: ${up} up front, ${mo} per month`, () => {
      const t = totals(TRADE_PACKAGES[slug].selection);
      expect([t.upfront, t.monthly]).toEqual([up, mo]);
      expect(t.yearOne).toBe(up + mo * 12);
    });
  }

  it('the starter is The System plus Care', () => {
    const t = totals(STARTER);
    expect([t.upfront, t.monthly]).toEqual([999, 79]);
  });

  it('never sums a quoted ("from") tier', () => {
    const t = totals({ website: 'custom', ai: 'custom' });
    expect([t.upfront, t.monthly]).toEqual([0, 0]);
    expect(t.quoted.map((l) => l.name)).toEqual(['Rebuild / Custom', 'Custom n8n workflows']);
  });

  it('charges one ads Jumpstart for one platform or both', () => {
    expect(totals({ ads: 'one-platform' }).upfront).toBe(199);
    expect(totals({ ads: 'both-platforms' }).upfront).toBe(199);
  });

  it('is empty with nothing picked', () => {
    expect(totals({}).empty).toBe(true);
  });
});

describe('trade packages', () => {
  it('has one package per industry page, and only real tier ids', () => {
    expect(Object.keys(TRADE_PACKAGES).sort()).toEqual(INDUSTRIES.map((x) => x.slug).sort());
    for (const p of Object.values(TRADE_PACKAGES)) {
      for (const g of GROUPS) {
        const id = p.selection[g.key];
        if (id) expect(tierIn(g.key, id), `${g.key}=${id}`).toBeDefined();
      }
    }
  });
});

describe('query string', () => {
  it('round-trips a selection and drops unknown ids', () => {
    const sel = TRADE_PACKAGES.roofing.selection;
    expect(parseSelection(Object.fromEntries(new URLSearchParams(toQuery(sel))))).toEqual(sel);
    expect(parseSelection({ site: 'nope', care: 'care' })).toEqual({ care: 'care' });
  });

  it('writes a contact message naming each pick and the totals', () => {
    const m = packageMessage(STARTER);
    expect(m).toContain('The System');
    expect(m).toContain('Care');
    expect(m).toContain('$999 up front');
  });
});
