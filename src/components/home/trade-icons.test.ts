import { describe, expect, it } from 'vitest';
import { INDUSTRIES } from '@/data/industries';
import { TRADE_ICONS } from './trade-icons';

describe('TRADE_ICONS', () => {
  it.each(INDUSTRIES.map((ind) => ind.slug))('has an icon for the %s industry page', (slug) => {
    expect(TRADE_ICONS[slug]).toBeDefined();
  });
});
