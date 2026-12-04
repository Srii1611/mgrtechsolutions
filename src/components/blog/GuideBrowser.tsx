'use client';

import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import GuideCard, { type GuideCardPost } from './GuideCard';
import { CATEGORIES } from '@/data/blog-categories';
import { SITE } from '@/data/site';
import { getLenisInstance } from '@/lib/lenis-instance';

const PER_PAGE = 9;

/**
 * "All guides": topic select, search, a 3-column grid and page numbers.
 *
 * Every card is always in the HTML (cards off the current page get `hidden`),
 * so search engines and no-JS visitors still reach every post.
 */
export default function GuideBrowser({ posts }: { posts: GuideCardPost[] }) {
  const reduce = useReducedMotion();
  const topRef = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  // Bumped on every filter/page change so cards replay their entrance; 0 = first paint, no animation.
  const [round, setRound] = useState(0);

  const matching = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (!category || p.categorySlug === category) &&
        (!q || `${p.title} ${p.category} ${p.sections.join(' ')}`.toLowerCase().includes(q)),
    );
  }, [posts, category, query]);

  const pages = Math.max(1, Math.ceil(matching.length / PER_PAGE));
  const current = Math.min(page, pages);
  const onPage = new Set(matching.slice((current - 1) * PER_PAGE, current * PER_PAGE).map((p) => p.slug));
  const order = new Map(matching.map((p, i) => [p.slug, i]));

  const change = (fn: () => void) => {
    fn();
    setRound((r) => r + 1);
  };
  const goTo = (n: number) => {
    change(() => setPage(n));
    const el = topRef.current;
    if (!el) return;
    const lenis = getLenisInstance();
    if (lenis) lenis.scrollTo(el, { offset: -24 });
    else el.scrollIntoView({ block: 'start' });
  };

  const categoryName = CATEGORIES.find((c) => c.slug === category)?.name;
  const countFor = (slug: string) => posts.filter((p) => p.categorySlug === slug).length;

  return (
    <div ref={topRef} className="grid scroll-mt-24 gap-7">
      <div className="grid gap-4 md:grid-cols-3 md:items-end md:gap-6">
        <h2 id="all-guides" className="text-[2.25rem] font-bold leading-none tracking-[-0.03em] text-cream-50 md:text-[2.75rem]">
          All guides
        </h2>
        <label className="grid gap-1 rounded-xl bg-cream-50 px-4 py-2 text-forest-950 focus-within:ring-2 focus-within:ring-accent">
          <span className="text-[0.75rem] font-semibold">Choose a topic</span>
          <select
            id="guide-topic"
            value={category}
            onChange={(e) => change(() => { setCategory(e.target.value); setPage(1); })}
            className="w-full bg-transparent pb-1 text-[1rem] outline-none"
          >
            <option value="">All topics ({posts.length})</option>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} ({countFor(c.slug)})
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 rounded-xl bg-cream-50 px-4 py-2 text-forest-950 focus-within:ring-2 focus-within:ring-accent">
          <span className="text-[0.75rem] font-semibold">Search guides</span>
          <input
            id="guide-search"
            type="search"
            value={query}
            onChange={(e) => change(() => { setQuery(e.target.value); setPage(1); })}
            placeholder="e.g. reviews, Google Maps, cost"
            autoComplete="off"
            className="w-full bg-transparent pb-1 text-[1rem] outline-none placeholder:text-ink-soft"
          />
        </label>
      </div>

      <p className="-mt-2 min-h-6 text-[0.875rem] text-mist" aria-live="polite">
        <b className="font-semibold text-cream-50">
          {matching.length} {matching.length === 1 ? 'guide' : 'guides'}
        </b>
        {categoryName && ` in ${categoryName}`}
        {query.trim() && ` matching “${query.trim()}”`}
        {pages > 1 && ` · page ${current} of ${pages}`}
      </p>

      {matching.length === 0 ? (
        <p className="py-6 text-mist">
          No guides match that yet. Try another word, or call and ask: {SITE.phone}.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {posts.map((post) => {
            const visible = onPage.has(post.slug);
            const i = (order.get(post.slug) ?? 0) % PER_PAGE;
            return (
              <motion.li
                key={`${post.slug}-${visible ? round : 'off'}`}
                hidden={!visible}
                style={{ order: order.get(post.slug) ?? 0 }}
                initial={round > 0 && !reduce ? { opacity: 0, y: 14 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: i * 0.035, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <GuideCard post={post} />
              </motion.li>
            );
          })}
        </ul>
      )}

      {pages > 1 && (
        <nav aria-label="Guide pages" className="flex flex-wrap items-center justify-center gap-1.5">
          <PagerButton label="Previous page" disabled={current === 1} onClick={() => goTo(current - 1)}>
            ‹
          </PagerButton>
          {Array.from({ length: pages }, (_, n) => n + 1).map((n) => (
            <PagerButton key={n} label={`Page ${n}`} current={n === current} onClick={() => goTo(n)}>
              {n}
            </PagerButton>
          ))}
          <PagerButton label="Next page" disabled={current === pages} onClick={() => goTo(current + 1)}>
            ›
          </PagerButton>
        </nav>
      )}
    </div>
  );
}

function PagerButton({
  children,
  label,
  current = false,
  disabled = false,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  current?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      disabled={disabled}
      onClick={onClick}
      className={`h-10 min-w-10 rounded-full border px-3 tabular-nums transition-colors disabled:cursor-default disabled:opacity-35 ${
        current
          ? 'border-accent bg-accent font-semibold text-forest-950'
          : 'border-forest-700 text-cream-50 hover:border-accent'
      }`}
    >
      {children}
    </button>
  );
}
