import { SITE } from '@/data/site';
import { CATEGORIES } from '@/data/blog-categories';
import { getAllPosts } from '@/lib/blog';
import { INDUSTRIES } from '@/data/industries';
import { TOWNS } from '@/data/towns';

export type SitemapRoute = {
  url: string;
  changeFrequency?:
    | 'always'
    | 'hourly'
    | 'daily'
    | 'weekly'
    | 'monthly'
    | 'yearly'
    | 'never';
  priority?: number;
};

/** Only routes that actually serve a page: a sitemap must never list a redirect. */
const STATIC_ROUTES: { path: string; priority: number; changeFrequency: SitemapRoute['changeFrequency'] }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'daily' },
  { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/faq', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/industries', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pricing', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/services/website-design', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/seo', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/ecommerce', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/google-ads', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/social-media', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/ai-automation', priority: 0.8, changeFrequency: 'monthly' },
];

export function buildSitemapRoutes(): SitemapRoute[] {
  const routes: SitemapRoute[] = STATIC_ROUTES.map((r) => ({
    url: `${SITE.url}${r.path}`,
    priority: r.priority,
    changeFrequency: r.changeFrequency,
  }));

  for (const post of getAllPosts()) {
    routes.push({
      url: `${SITE.url}/blog/${post.slug}`,
      priority: 0.5,
      changeFrequency: 'monthly',
    });
  }

  for (const industry of INDUSTRIES) {
    routes.push({
      url: `${SITE.url}/industries/${industry.slug}`,
      priority: 0.7,
      changeFrequency: 'monthly',
    });
  }

  for (const town of TOWNS) {
    routes.push({
      url: `${SITE.url}/areas/${town.slug}`,
      priority: 0.7,
      changeFrequency: 'monthly',
    });
  }

  for (const category of CATEGORIES) {
    routes.push({
      url: `${SITE.url}/blog/category/${category.slug}`,
      priority: 0.6,
      changeFrequency: 'weekly',
    });
  }

  return routes;
}
