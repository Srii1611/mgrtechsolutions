import Link from 'next/link';
import { ABOUT_HERO } from '@/data/about';

/**
 * S1 — Hero (dark). The stock portrait was removed 2026-12-03: it was not
 * Srii, which contradicted the "Honesty over impressiveness" rule on this
 * page. Add a real photo here when one exists.
 */
export default function AboutHero() {
  return (
    <section className="dot-grid on-dark bg-forest-950 pb-16 pt-24">
      <div className="container-page">
        <nav aria-label="Breadcrumb" className="eyebrow text-mist">
          <Link href="/" className="transition-colors hover:text-accent">
            HOME
          </Link>
          <span className="mx-2 text-forest-700" aria-hidden="true">
            /
          </span>
          <span className="text-accent">{ABOUT_HERO.breadcrumb}</span>
        </nav>

        <div className="mt-14">
          <p className="eyebrow text-accent">{ABOUT_HERO.eyebrow}</p>
          <h1 className="h1-page mt-4 font-medium text-cream-50">
            {ABOUT_HERO.headline}
            <span className="mt-1 block text-accent">{ABOUT_HERO.headlineAccent}</span>
          </h1>
          <p className="lede mt-8 max-w-xl text-mist">{ABOUT_HERO.body}</p>
        </div>
      </div>
    </section>
  );
}
