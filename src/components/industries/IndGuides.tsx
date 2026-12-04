import Link from 'next/link';
import { getPost } from '@/lib/blog';
import { RELATED_GUIDES, type GuidePage } from '@/data/related-guides';

/** "Related guides" for a trade page, styled for the dark Industries pages. Server component. */
export default function IndGuides({ page }: { page: GuidePage }) {
  const posts = RELATED_GUIDES[page].map((slug) => getPost(slug)).filter((p) => p !== undefined);
  if (posts.length === 0) return null;

  return (
    <section className="container-page ind-sec" aria-labelledby="ind-guides-heading">
      <h2 id="ind-guides-heading" className="eyebrow m-0 text-mist">
        Related guides
      </h2>
      <ul className="ind-guides">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="ind-guide">
              <span className="eyebrow">{post.category}</span>
              <h3>{post.title}</h3>
              <p className="ind-guide-time">{post.readTime} min read</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
