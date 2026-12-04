import { describe, expect, it } from 'vitest';
import { SERVICE_MENU } from '@/data/nav-menu';
import { WD_HERO } from '@/data/website-design';
import { SEO_PAGE } from '@/data/service-pages/seo';
import { ECOMMERCE_PAGE } from '@/data/service-pages/ecommerce';
import { GOOGLE_ADS_PAGE } from '@/data/service-pages/google-ads';
import { SOCIAL_PAGE } from '@/data/service-pages/social-media';
import { AI_AUTOMATION_PAGE } from '@/data/service-pages/ai-automation';

const PAGES: Record<string, { headline: string; headlineAccent: string }> = {
  '/services/website-design': WD_HERO,
  '/services/seo': SEO_PAGE.hero,
  '/services/ecommerce': ECOMMERCE_PAGE.hero,
  '/services/google-ads': GOOGLE_ADS_PAGE.hero,
  '/services/social-media': SOCIAL_PAGE.hero,
  '/services/ai-automation': AI_AUTOMATION_PAGE.hero,
};

describe('services mega-menu', () => {
  const items = SERVICE_MENU.flatMap((g) => g.items);

  it('lists all six service pages once', () => {
    expect(items.map((i) => i.link).sort()).toEqual(Object.keys(PAGES).sort());
  });

  it.each(items.map((i) => [i.link, i] as const))('%s headline matches its page', (link, item) => {
    expect(item.head).toBe(PAGES[link].headline);
    expect(item.accent).toBe(PAGES[link].headlineAccent);
  });
});
