import Link from 'next/link';
import { CATEGORY_BY_SLUG } from '@/data/blog-categories';

export type GuideCardPost = {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  readTime: number;
  /** First few section headings, from guideSections(). */
  sections: string[];
  /** Number of top-level sections in the post. */
  total: number;
};

/** Two cover shades, alternated by category, so a page of covers isn't one flat block. */
const COVER_SHADE: Record<string, string> = {
  'local-seo': 'bg-forest-900',
  'lead-generation': 'bg-forest-800',
  'website-performance': 'bg-forest-900',
  'content-marketing': 'bg-forest-800',
  'business-growth': 'bg-forest-900',
  'ai-search': 'bg-forest-800',
};

/**
 * Blog card in the Orbit Media pattern: the cover informs before the click.
 * The cover lists the guide's real section headings ("Inside this guide");
 * the body carries the topic, title, read time and section count.
 */
export default function GuideCard({ post, headingLevel = 'h3' }: { post: GuideCardPost; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  const icon = CATEGORY_BY_SLUG.get(post.categorySlug)?.icon;
  const more = post.total - post.sections.length;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid h-full min-w-0 grid-cols-1 grid-rows-[auto_1fr] overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_36px_-24px_var(--color-forest-950)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div
        className={`dot-grid flex aspect-[16/10] flex-col justify-between gap-3 p-5 text-cream-50 md:p-6 ${COVER_SHADE[post.categorySlug] ?? 'bg-forest-900'}`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow text-[0.6875rem] text-accent">Inside this guide</span>
          {icon && (
            <span
              aria-hidden="true"
              className="block size-7 shrink-0 bg-accent"
              style={{ maskImage: `url(${icon})`, WebkitMaskImage: `url(${icon})`, maskSize: 'contain', WebkitMaskSize: 'contain' }}
            />
          )}
        </div>
        <ol className="grid gap-1.5">
          {post.sections.map((s, i) => (
            <li
              key={s}
              className="grid grid-cols-[1.6rem_minmax(0,1fr)] items-baseline text-[0.875rem] leading-snug transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 md:text-[0.9375rem]"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="font-mono text-[0.6875rem] text-mist">{String(i + 1).padStart(2, '0')}</span>
              <span className="line-clamp-2">{s}</span>
            </li>
          ))}
        </ol>
        <span className="eyebrow text-[0.6875rem] text-mist">{more > 0 ? `+ ${more} more sections` : ' '}</span>
      </div>

      <div className="grid content-start gap-2.5 p-5 md:p-6">
        <span className="eyebrow text-[0.6875rem] text-accent-ink">{post.category}</span>
        <Heading className="text-[1.1875rem] font-semibold leading-tight text-forest-950 [text-wrap:balance] md:text-[1.25rem]">
          {post.title} <span className="text-accent-ink" aria-hidden="true">›</span>
        </Heading>
        <span className="text-[0.84375rem] text-ink-soft">
          {post.readTime} min read · {post.total} sections
        </span>
      </div>
    </Link>
  );
}
