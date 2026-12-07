import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/components/industries/industries.css';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/motion/Reveal';
import HeroSearch from '@/components/industries/HeroSearch';
import LitIntro from '@/components/industries/LitIntro';
import CountUp from '@/components/industries/CountUp';
import WorkStrip from '@/components/industries/WorkStrip';
import IndFaq from '@/components/industries/IndFaq';
import IndGuides from '@/components/industries/IndGuides';
import IndClose from '@/components/industries/IndClose';
import PackageBuilder from '@/components/pricing/PackageBuilder';
import { TRADE_PACKAGES } from '@/data/packages';
import { Arrow, Check } from '@/components/industries/IndIcons';
import { buildBreadcrumbs, buildFaqPage } from '@/lib/schema';
import { DEFAULT_STATS, INDUSTRIES, INDUSTRY_CLOSE, WORK, getIndustry } from '@/data/industries';

/** Only the eight trade pages exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return {
    title: ind.metaTitle,
    description: ind.metaDescription,
    alternates: { canonical: `/industries/${ind.slug}` },
  };
}

const d = (s: string) => ({ '--d': s }) as React.CSSProperties;

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const stats = ind.stats ?? DEFAULT_STATS;
  const others = INDUSTRIES.filter((x) => x.slug !== ind.slug);

  return (
    <div className="ind">
      <JsonLd
        data={buildBreadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'Industries', url: '/industries' },
          { name: ind.name, url: `/industries/${ind.slug}` },
        ])}
      />
      <JsonLd data={buildFaqPage(ind.faq.map((f) => ({ q: f.q, a: f.a })))} />

      {/* Hero */}
      <section className="container-page ind-hero" aria-labelledby="ind-heading">
        <Link href="/industries" className="ind-back ind-rise">
          ← All industries
        </Link>
        <span className="ind-pill ind-rise" style={d('.04s')}>
          {ind.name.toUpperCase()}
        </span>
        <h1 id="ind-heading" className="ind-h1 ind-grad ind-rise" style={d('.1s')}>
          {ind.h1[0]}
          <br />
          {ind.h1[1]}
        </h1>
        <p className="ind-lede ind-rise" style={d('.2s')}>
          {ind.lede}
        </p>
        <HeroSearch queries={ind.queries} />
      </section>

      {/* Intro + stats */}
      <section className="container-page ind-intro" aria-label="Overview">
        <LitIntro text={ind.intro} />
        <Reveal className="ind-stats">
          <dl>
            {stats.map((s) => (
              <div key={s.label} className="ind-stat">
                <dt>{s.label}</dt>
                <dd>
                  <CountUp value={s.value} prefix={s.prefix} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="ind-stats-src">Prices and timelines as written on the Services page.</p>
        </Reveal>
      </section>

      {/* Problems */}
      <section className="container-page ind-sec" aria-labelledby="ind-problems-heading">
        <Reveal>
          <h2 id="ind-problems-heading" className="ind-h2 ind-grad">
            Sound familiar?
          </h2>
        </Reveal>
        <ol className="ind-plist">
          {ind.problems.map(([h, p], i) => (
            <Reveal as="li" key={h} delay={i * 0.06} className="ind-prob">
              <span className="ind-prob-n" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{h}</h3>
              <p>{p}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* What we build */}
      <section className="container-page ind-sec" aria-labelledby="ind-build-heading">
        <Reveal>
          <h2 id="ind-build-heading" className="ind-h2 ind-grad">
            What we build
            <br />
            for {ind.buildFor}.
          </h2>
        </Reveal>
        <Reveal>
          <ul className="ind-cols">
            {ind.build.map(([h, p]) => (
              <li key={h} className="ind-col">
                <span className="ind-chk" aria-hidden="true">
                  <Check />
                </span>
                <h3>{h}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Link href="/contact" className="ind-btn ind-btn-light">
          Get started
        </Link>
      </section>

      {/* SEO (roofers, contractors) */}
      {ind.seo && (
        <section className="container-page ind-sec" aria-labelledby="ind-seo-heading">
          <Reveal>
            <h2 id="ind-seo-heading" className="ind-h2 ind-grad">
              {ind.seo.heading}
            </h2>
          </Reveal>
          <Reveal>
            <p className="ind-lede">{ind.seo.lede}</p>
          </Reveal>
          <Reveal>
            <ul className="ind-cols">
              {ind.seo.points.map(([h, p]) => (
                <li key={h} className="ind-col">
                  <span className="ind-chk" aria-hidden="true">
                    <Check />
                  </span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <p className="ind-seo-price">
            {ind.seo.price} <Link href="/services/seo">See how SEO works</Link>
          </p>
        </section>
      )}

      {/* Sub-services */}
      <section className="container-page ind-sec" aria-labelledby="ind-subs-heading">
        <Reveal>
          <h2 id="ind-subs-heading" className="ind-h2 ind-grad">
            A page for every
            <br />
            job you do.
          </h2>
        </Reveal>
        <ul className="ind-subgrid">
          {ind.subs.map(([h, p], i) => (
            <Reveal as="li" key={h} delay={(i % 3) * 0.07}>
              <Link href="/contact" className="ind-sub">
                <h3>{h}</h3>
                <p>{p}</p>
                <span className="ind-sub-go">Ask about yours →</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* What it costs: the package builder, opened on this trade's suggested package */}
      {TRADE_PACKAGES[ind.slug] && (
        <section id="cost" className="container-page ind-sec" aria-labelledby="ind-cost-heading">
          <Reveal>
            <span className="ind-pill">SUGGESTED FOR {ind.name.toUpperCase()}</span>
          </Reveal>
          <Reveal>
            <h2 id="ind-cost-heading" className="ind-h2 ind-grad">
              What it costs.
            </h2>
          </Reveal>
          <Reveal>
            <p className="ind-lede">
              {TRADE_PACKAGES[ind.slug].why} It&rsquo;s a starting point: change anything and the total updates.
            </p>
          </Reveal>
          <PackageBuilder
            initial={TRADE_PACKAGES[ind.slug].selection}
            reset={{ label: `Reset to the ${ind.short.toLowerCase()} package`, selection: TRADE_PACKAGES[ind.slug].selection }}
            framed
            idPrefix={`ind-${ind.slug}`}
          />
        </section>
      )}

      <WorkStrip
        items={WORK}
        heading={
          <>
            From first call
            <br />
            to live site.
          </>
        }
      />

      {/* FAQ */}
      <section className="container-page ind-faq" aria-labelledby="ind-faq-heading">
        <Reveal>
          <h2 id="ind-faq-heading" className="ind-h2 ind-grad">
            Common questions.
          </h2>
        </Reveal>
        <IndFaq items={ind.faq} />
      </section>

      <IndGuides page={ind.guides} />

      {/* Other industries */}
      <section className="container-page ind-sec" aria-labelledby="ind-others-heading">
        <Reveal>
          <h2 id="ind-others-heading" className="ind-h2 ind-grad">
            Other industries
            <br />we build for.
          </h2>
        </Reveal>
        <ul className="ind-olinks">
          {others.map((x, i) => (
            <Reveal as="li" key={x.slug} delay={(i % 4) * 0.05}>
              <Link href={`/industries/${x.slug}`} className="ind-olink">
                <b>
                  {x.name} <Arrow />
                </b>
                <span>“{x.queries[0]}”</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <IndClose heading={INDUSTRY_CLOSE.heading} text={INDUSTRY_CLOSE.text} />
    </div>
  );
}
