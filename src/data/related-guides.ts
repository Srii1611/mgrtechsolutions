/**
 * Which blog posts each selling page links to ("Related guides").
 * All the mapping lives here. Each list has 2 to 4 post slugs, and a test
 * (related-guides.test.ts) fails if a slug is not a live post.
 *
 * E-commerce has no entry yet: there is no post for it.
 */
export type GuidePage =
  | 'website-design'
  | 'seo'
  | 'google-ads'
  | 'ai-automation'
  | 'social-media'
  | 'industries-contractors'
  | 'industries-roofing'
  | 'industries-plumbing'
  | 'industries-hvac'
  | 'industries-electricians'
  | 'industries-landscaping'
  | 'industries-auto-repair'
  | 'industries-retail'
  | 'faq';

export const RELATED_GUIDES: Record<GuidePage, readonly string[]> = {
  'website-design': [
    'how-much-does-a-contractor-website-cost',
    'real-cost-cheap-website',
    'diy-website-builders-vs-done-for-you',
    'website-not-generating-leads',
  ],
  seo: [
    'local-seo-101',
    'how-long-does-seo-take',
    'how-to-rank-google-maps',
    'local-seo-mistakes-contractors-make',
  ],
  'google-ads': ['local-seo-vs-paid-ads', 'retargeting-ads-explained', 'angi-homeadvisor-alternative'],
  'ai-automation': ['how-to-respond-to-leads-faster', 'how-to-follow-up-with-leads', 'how-to-track-leads'],
  'social-media': ['video-content-for-local-businesses', 'how-to-get-more-google-reviews'],
  'industries-contractors': [
    'general-contractor-marketing',
    'remodeling-company-marketing',
    'how-much-does-a-contractor-website-cost',
  ],
  'industries-roofing': [
    'content-marketing-roofers',
    'local-seo-mistakes-contractors-make',
    'service-area-pages-rank-multiple-cities',
  ],
  'industries-plumbing': ['good-website-plumbing-company', 'how-to-respond-to-leads-faster'],
  'industries-hvac': ['website-design-hvac-companies', 'content-marketing-hvac'],
  'industries-electricians': ['content-marketing-electricians', 'how-to-get-more-google-reviews'],
  'industries-landscaping': ['content-marketing-landscapers', 'google-business-profile-optimization'],
  'industries-auto-repair': ['auto-repair-shop-marketing'],
  'industries-retail': ['what-should-local-business-website-include'],
  faq: ['choose-digital-marketing-partner'],
};
