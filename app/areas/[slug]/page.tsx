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
import IndClose from '@/components/industries/IndClose';
import { Arrow, Check } from '@/components/industries/IndIcons';
import { buildBreadcrumbs, buildFaqPage, buildService } from '@/lib/schema';
import { INDUSTRIES, INDUSTRY_CLOSE, WORK } from '@/data/industries';
import { TOWNS, getTown } from '@/data/towns';

/** Only the towns in towns.ts have a page; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return TOWNS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const town = getTown(slug);
  if (!town) return {};
  return {
    title: town.metaTitle,
    description: town.metaDescription,
    alternates: { canonical: `/areas/${town.slug}` },
  };
}

const d = (s: string) => ({ '--d': s }) as React.CSSProperties;

export default async function TownPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const town = getTown(slug);
  if (!town) notFound();

  const trades = town.trades.map((s) => INDUSTRIES.find((x) => x.slug === s)!);
  const others = TOWNS.filter((t) => t.slug !== town.slug);
  const path = `/areas/${town.slug}`;

  return (
    <div className="ind">
      <JsonLd
        data={buildService({
          name: 'Website design and local SEO',
          description: town.metaDescription,
          path,
          areas: [town.name],
        })}
      />
      <JsonLd
        data={buildBreadcrumbs([
          { name: 'Home', url: '/' },
          { name: `${town.name}, MA`, url: path },
        ])}
      />
      <JsonLd data={buildFaqPage(town.faq.map((f) => ({ q: f.q, a: f.a })))} />

      {/* Hero */}
      <section className="container-page ind-hero" aria-labelledby="town-heading">
        <span className="ind-pill ind-rise">{town.name.toUpperCase()}, MA</span>
        <h1 id="town-heading" className="ind-h1 ind-grad ind-rise" style={d('.1s')}>
          {town.h1[0]}
          <br />
          {town.h1[1]}
        </h1>
        <p className="ind-lede ind-rise" style={d('.2s')}>
          {town.lede}
        </p>
        <HeroSearch queries={town.queries} />
      </section>

      {/* Intro + facts */}
      <section className="container-page ind-intro" aria-label="Overview">
        <LitIntro text={town.intro} />
        <Reveal className="ind-stats">
          <dl>
            {town.stats.map((s) => (
              <div key={s.label} className="ind-stat">
                <dt>{s.label}</dt>
                <dd>
                  <CountUp value={s.value} prefix={s.prefix} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="ind-stats-src">{town.statsSource}</p>
        </Reveal>
      </section>

      {/* Why local */}
      <section className="container-page ind-sec" aria-labelledby="town-local-heading">
        <Reveal>
          <h2 id="town-local-heading" className="ind-h2 ind-grad">
            {town.localHeading[0]}
            <br />
            {town.localHeading[1]}
          </h2>
        </Reveal>
        <Reveal>
          <ul className="ind-cols">
            {town.local.map(([h, p]) => (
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

      <WorkStrip
        items={WORK}
        heading={
          <>
            Sites we&rsquo;ve built
            <br />
            and are building.
          </>
        }
      />

      {/* Trades */}
      <section className="container-page ind-sec" aria-labelledby="town-trades-heading">
        <Reveal>
          <h2 id="town-trades-heading" className="ind-h2 ind-grad">
            Who we build for
            <br />
            in {town.name}.
          </h2>
        </Reveal>
        <ul className="ind-olinks">
          {trades.map((x, i) => (
            <Reveal as="li" key={x.slug} delay={(i % 4) * 0.05}>
              <Link href={`/industries/${x.slug}`} className="ind-olink">
                <b>
                  {x.name} <Arrow />
                </b>
                <span>
                  “{x.buildFor} in {town.name.toLowerCase()}”
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="container-page ind-faq" aria-labelledby="town-faq-heading">
        <Reveal>
          <h2 id="town-faq-heading" className="ind-h2 ind-grad">
            Common questions.
          </h2>
        </Reveal>
        <IndFaq items={town.faq} />
      </section>

      {/* Other towns */}
      <section className="container-page ind-sec" aria-labelledby="town-others-heading">
        <Reveal>
          <h2 id="town-others-heading" className="ind-h2 ind-grad">
            Nearby towns
            <br />
            we work in.
          </h2>
        </Reveal>
        <ul className="ind-olinks">
          {others.map((t, i) => (
            <Reveal as="li" key={t.slug} delay={i * 0.05}>
              <Link href={`/areas/${t.slug}`} className="ind-olink">
                <b>
                  {t.name}, MA <Arrow />
                </b>
                <span>“{t.queries[0]}”</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <IndClose heading={INDUSTRY_CLOSE.heading} text={INDUSTRY_CLOSE.text} />
    </div>
  );
}
