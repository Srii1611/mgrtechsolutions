import { describe, expect, it } from 'vitest';
import { GROUPS, packageMessage, parseSelection, tierIn, toQuery, totals } from './package';
import { STARTER, TRADE_PACKAGES } from '@/data/packages';
import { INDUSTRIES } from '@/data/industries';

describe('package totals', () => {
  // Figures Srii approved on 2026-12-04 (current prices.ts).
  const approved: Record<string, [number, number]> = {
    plumbing: [1597, 407],
    hvac: [1597, 407],
    electricians: [1398, 328],
    roofing: [1773, 877],
    contractors: [1398, 578],
    landscaping: [999, 578],
    'auto-repair': [1597, 407],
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

  it('charges the ads Jumpstart once per platform', () => {
    expect(totals({ ads: 'both-platforms' }).upfront).toBe(750);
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
