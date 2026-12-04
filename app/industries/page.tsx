import type { Metadata } from 'next';
import '@/components/industries/industries.css';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/motion/Reveal';
import SerpCard from '@/components/industries/SerpCard';
import IndClose from '@/components/industries/IndClose';
import { buildBreadcrumbs } from '@/lib/schema';
import { INDUSTRIES, INDUSTRIES_HUB as HUB } from '@/data/industries';

export const metadata: Metadata = {
  title: 'Website Design by Industry',
  description:
    'Websites for contractors, roofers, plumbers, HVAC companies, electricians, landscapers, auto repair shops and boutiques, built around the searches each trade’s customers make.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  return (
    <div className="ind">
      <JsonLd
        data={buildBreadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'Industries', url: '/industries' },
        ])}
      />

      <section className="container-page ind-hero" aria-labelledby="ind-hub-heading">
        <span className="ind-pill ind-rise">{HUB.eyebrow}</span>
        <h1 id="ind-hub-heading" className="ind-h1 ind-grad ind-rise" style={{ '--d': '.08s' } as React.CSSProperties}>
          {HUB.h1[0]}
          <br />
          {HUB.h1[1]}
        </h1>
        <p className="ind-lede ind-rise" style={{ '--d': '.18s' } as React.CSSProperties}>
          {HUB.lede}
        </p>
      </section>

      <section className="container-page" aria-label="Industries">
        <ul className="ind-cards">
          {INDUSTRIES.map((ind, i) => (
            <Reveal as="li" key={ind.slug} delay={(i % 4) * 0.07}>
              <SerpCard index={i} href={`/industries/${ind.slug}`} name={ind.name} text={ind.card} query={ind.queries[0]} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="container-page ind-why" aria-labelledby="ind-why-heading">
        <Reveal>
          <h2 id="ind-why-heading" className="ind-h2 ind-grad">
            {HUB.whyHeading}
          </h2>
        </Reveal>
        <div>
          <Reveal>
            <p className="ind-why-big">{HUB.whyBig}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="ind-why-small">{HUB.whySmall}</p>
          </Reveal>
        </div>
      </section>

      <IndClose heading={HUB.closeHeading} text={HUB.closeText} />
    </div>
  );
}
