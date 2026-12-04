import type { Metadata } from 'next';
import '@/components/faq/faq.css';
import JsonLd from '@/components/JsonLd';
import FaqChat from '@/components/faq/FaqChat';
import FaqList from '@/components/faq/FaqList';
import { buildBreadcrumbs, buildFaqPage } from '@/lib/schema';
import { SITE } from '@/data/site';
import { FAQ_CLOSE, FAQ_GROUPS, FAQ_HERO, FAQ_META } from '@/data/faq';

export const metadata: Metadata = {
  title: FAQ_META.title,
  description: FAQ_META.description,
  alternates: { canonical: '/faq' },
};

/**
 * /faq, rebuilt 2026-12-04 from the approved prototype. No phone number on
 * this page: the close offers email and the 15-minute call, and the footer
 * shows socials only here (FooterCall NO_CALL_BLOCK).
 */
export default function FaqPage() {
  return (
    <div className="fq">
      <JsonLd data={buildFaqPage(FAQ_GROUPS.flatMap((g) => g.items))} />
      <JsonLd
        data={buildBreadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'FAQ', url: '/faq' },
        ])}
      />

      {/* 1. Hero: headline left, chat window right */}
      <section className="container-page fq-hero" aria-labelledby="fq-title">
        <div className="fq-hero-copy">
          <span className="fq-pill">{FAQ_HERO.pill}</span>
          <h1 id="fq-title" className="fq-h1">
            {FAQ_HERO.headline}
          </h1>
          <p className="fq-lede">{FAQ_HERO.lede}</p>
          <nav aria-label="Jump to a question group">
            <ul className="fq-chips">
              {FAQ_GROUPS.map((g) => (
                <li key={g.id}>
                  <a className="fq-chip" href={`#${g.id}`}>
                    {g.chip}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <FaqChat />
      </section>

      {/* 2. Questions */}
      <FaqList />

      {/* 3. Ask the one that isn't here */}
      <section className="fq-close" aria-labelledby="fq-ask">
        <div className="container-page fq-close-inner">
          <h2 id="fq-ask" className="fq-big">
            {FAQ_CLOSE.heading}
          </h2>
          <div className="fq-close-links">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a className="fq-book" href={SITE.calUrl} target="_blank" rel="noopener noreferrer">
              {FAQ_CLOSE.bookLabel} &rarr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
