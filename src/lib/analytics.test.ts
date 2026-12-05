import { describe, it, expect } from 'vitest';
import { clickEventFor } from './analytics';

describe('clickEventFor', () => {
  it('names a call link', () => {
    expect(clickEventFor('tel:+17744601116')).toBe('phone_click');
  });

  it('names an email link', () => {
    expect(clickEventFor('mailto:someone@example.com?subject=Referral')).toBe('email_click');
  });

  it('ignores ordinary links', () => {
    expect(clickEventFor('/contact')).toBeNull();
    expect(clickEventFor('https://cal.com/mgrtechsolutions/15min')).toBeNull();
  });
});
