import { SITE, SOCIAL } from '@/data/site';
import { truncateAtWordBoundary } from '@/lib/blog';

const METROWEST_TOWNS = [
  'Ashland',
  'Framingham',
  'Natick',
  'Hopkinton',
  'Holliston',
  'Marlborough',
  'Southborough',
  'Westborough',
];

const HEADLINE_MAX = 110;

/** One ID for the business, so other records can point at it instead of repeating it. */
const BUSINESS_ID = `${SITE.url}/#business`;

const areaServed = () => METROWEST_TOWNS.map((name) => ({ '@type': 'City', name }));

export function buildLocalBusiness(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: SITE.legalName,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    description: SITE.tagline,
    image: `${SITE.url}/brand/mgrtech-mark-full-on-light.png`,
    logo: `${SITE.url}/brand/mgrtech-mark-full-on-light.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ashland',
      addressRegion: 'MA',
      addressCountry: 'US',
    },
    areaServed: areaServed(),
    // Mirrors SITE.hours.
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
    sameAs: SOCIAL.map((profile) => profile.href),
  };
}

/** A Service at /services/<slug>, or at `path` for other pages (e.g. a town page). */
export function buildService(service: {
  name: string;
  description: string;
  slug?: string;
  path?: string;
  /** Towns this page targets. Defaults to every MetroWest town we serve. */
  areas?: readonly string[];
}): object {
  const path = service.path ?? `/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: `${SITE.url}${path}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: service.areas ? service.areas.map((name) => ({ '@type': 'City', name })) : areaServed(),
  };
}

export function buildWebSite(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
  };
}

export function buildArticle(post: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  datePublished?: string;
  /** When the post was last updated (YYYY-MM-DD). Omitted when there is none. */
  dateModified?: string;
}): object {
  const headline = truncateAtWordBoundary(post.title, HEADLINE_MAX - 1);

  const article: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description: post.excerpt,
    author: {
      '@type': 'Organization',
      name: SITE.legalName,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.legalName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/brand/mgrtech-mark-full-on-light.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE.url}/blog/${post.slug}`,
    },
    articleSection: post.category,
  };

  if (post.datePublished) {
    article.datePublished = post.datePublished;
  }
  if (post.dateModified) {
    article.dateModified = post.dateModified;
  }

  return article;
}

export function buildBreadcrumbs(items: { name: string; url: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE.url}${item.url}`,
    })),
  };
}

export function buildFaqPage(items: { q: string; a: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
