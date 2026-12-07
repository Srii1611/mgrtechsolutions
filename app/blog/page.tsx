import type { Metadata } from 'next';
import Link from 'next/link';
import GuideBrowser from '@/components/blog/GuideBrowser';
import GuideCard, { type GuideCardPost } from '@/components/blog/GuideCard';
import ReviewForm from '@/components/contact/ReviewForm';
import { getAllPosts, type Post } from '@/lib/blog';
import { guideSections } from '@/lib/guide-sections';
import { CATEGORIES, CATEGORY_BY_SLUG } from '@/data/blog-categories';
import { FEATURED_SLUGS } from '@/data/blog-featured';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Plain-English guides on getting found on Google, getting more calls, and running a website that books jobs, for local service businesses.',
  alternates: { canonical: '/blog' },
};

/** "Rather have it done for you?": the services the guides teach, as real pages. */
const DONE_FOR_YOU = [
  {
    href: '/services/website-design',
    name: 'Website Design & Development',
    line: 'A hand-coded site built to make the phone ring.',
    icon: 'website-performance',
  },
  {
    href: '/services/seo',
    name: 'Local SEO',
    line: 'Show up in the map results where customers look.',
    icon: 'local-seo',
  },
  {
    href: '/services/ai-automation',
    name: 'AI Automation',
    line: 'Missed-call text back and lead follow-up that runs on its own.',
    icon: 'lead-generation',
  },
];

function toCard(post: Post): GuideCardPost {
  const { sections, total } = guideSections(post.headings);
  return {
    slug: post.slug,
    title: post.title,
    category: post.category,
    categorySlug: post.categorySlug,
    readTime: post.readTime,
    sections,
    total,
  };
}

/**
 * Blog index in the Orbit Media pattern (approved prototype, 2026-12-03):
 * topics headline → three featured guides → free review card → dark "All guides"
 * band (topic, search, grid, pages) → done-for-you services. The site footer
 * (big phone number) closes the page.
 */
export default function BlogIndexPage() {
  const posts = getAllPosts();
  const cards = posts.map(toCard).sort((a, b) => a.title.localeCompare(b.title));
  const featured = FEATURED_SLUGS.map((slug) => cards.find((c) => c.slug === slug)).filter(
    (c): c is GuideCardPost => Boolean(c),
  );

  return (
    <>
      {/* 1. Topics headline. The review ask waits until after the featured guides. */}
      <section className="bg-cream-100 pb-12 pt-24 md:pb-16 md:pt-32">
        <div className="container-page">
          <div className="max-w-4xl">
            <nav aria-label="Breadcrumb" className="eyebrow text-ink-soft">
              <Link href="/" className="transition-colors hover:text-accent-ink">
                HOME
              </Link>
              <span className="mx-2 text-cream-300" aria-hidden="true">
                /
              </span>
              <span className="text-accent-ink">BLOG</span>
            </nav>
            <h1 className="mt-6 text-[2.25rem] font-bold leading-[1.04] tracking-[-0.03em] text-forest-950 [text-wrap:balance] md:text-[3.5rem]">
              Practical guides to <span className="text-accent-ink">ranking on Google</span>, getting more
              calls, and building a website that books jobs
            </h1>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.65] text-ink-soft">
              {posts.length} plain-English guides for plumbers, contractors, cleaners, landscapers and other
              local service businesses.
            </p>
            <nav aria-labelledby="browse-topics" className="mt-10">
              <h2 id="browse-topics" className="eyebrow text-ink-soft">
                Browse by topic
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/blog/category/${c.slug}`}
                      className="inline-flex items-center gap-2.5 rounded-full border border-cream-300 bg-cream-50 py-2 pl-2.5 pr-4 text-[0.9375rem] text-forest-950 transition-colors hover:border-accent-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="block size-5 bg-accent-ink"
                        style={{
                          maskImage: `url(${c.icon})`,
                          WebkitMaskImage: `url(${c.icon})`,
                          maskSize: 'contain',
                          WebkitMaskSize: 'contain',
                        }}
                      />
                      {c.name}
                      <span className="font-mono text-[0.75rem] text-ink-soft">
                        {posts.filter((p) => p.categorySlug === c.slug).length}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

        </div>
      </section>

      {/* 2. Featured */}
      <section aria-labelledby="start-here" className="bg-cream-100 pb-16 md:pb-20">
        <div className="container-page">
          <h2 id="start-here" className="text-center text-[1rem] font-semibold text-forest-950">
            Start with these
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {featured.map((post) => (
              <li key={post.slug}>
                <GuideCard post={post} />
              </li>
            ))}
          </ul>

          <aside
            aria-labelledby="blog-review-h"
            className="mt-12 grid gap-6 rounded-[1.25rem] border border-cream-300 bg-cream-50 p-6 shadow-[0_24px_40px_-32px_var(--color-forest-950)] md:mt-14 md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-12"
          >
            <div>
              <h2 id="blog-review-h" className="text-[1.375rem] font-semibold leading-tight text-forest-950 md:text-[1.625rem]">
                Rather we look at your site?
              </h2>
              <p className="mt-2 max-w-[46ch] text-[0.9375rem] leading-[1.6] text-ink-soft">
                Send your website. We&rsquo;ll look at it ourselves and email back the 3 things most likely costing you
                calls, in plain English. Free, one email, no follow-up sequence.
              </p>
            </div>
            <ReviewForm showHeader={false} compact />
          </aside>
        </div>
      </section>

      {/* 3. All guides */}
      <section aria-labelledby="all-guides" className="on-dark bg-forest-950 py-16 md:py-20">
        <div className="container-page">
          <GuideBrowser posts={cards} />
        </div>
      </section>

      {/* 4. Done for you */}
      <section aria-labelledby="done-for-you" className="bg-cream-100 py-16 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
          <div>
            <h2 id="done-for-you" className="h2-section text-forest-950">
              Rather have it done for you?
            </h2>
            <div className="my-5 h-[3px] w-[52px] rounded-sm bg-accent" aria-hidden="true" />
            <p className="max-w-[48ch] text-[1.0625rem] leading-[1.65] text-ink-soft">
              Every guide here explains how to do it yourself. If you&rsquo;d rather spend your time on jobs,
              this is the work we do for local businesses, with one point of contact from the first call to
              launch.
            </p>
            <a
              href={SITE.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-forest-950 px-6 py-3 font-semibold text-cream-50 transition-colors hover:bg-forest-800"
            >
              Book a free 15-minute call
            </a>
          </div>
          <ul className="grid gap-3">
            {DONE_FOR_YOU.map((s) => {
              const icon = CATEGORY_BY_SLUG.get(s.icon)?.icon;
              return (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="grid grid-cols-[3rem_minmax(0,1fr)_1.25rem] items-center gap-4 rounded-2xl border border-cream-300 bg-cream-50 px-5 py-4 transition hover:translate-x-1 hover:border-accent-ink motion-reduce:transition-none motion-reduce:hover:translate-x-0"
                  >
                    <span className="grid size-12 place-items-center rounded-xl bg-forest-950" aria-hidden="true">
                      {icon && (
                        <span
                          className="block size-6 bg-accent"
                          style={{
                            maskImage: `url(${icon})`,
                            WebkitMaskImage: `url(${icon})`,
                            maskSize: 'contain',
                            WebkitMaskSize: 'contain',
                          }}
                        />
                      )}
                    </span>
                    <span>
                      <span className="block text-[1.0625rem] font-semibold text-forest-950">{s.name}</span>
                      <span className="text-[0.875rem] text-ink-soft">{s.line}</span>
                    </span>
                    <span className="text-accent-ink" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
