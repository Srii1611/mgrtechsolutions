import type { Metadata } from 'next';
import '@/components/about/about.css';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/motion/Reveal';
import AboutHello from '@/components/about/AboutHello';
import { buildBreadcrumbs } from '@/lib/schema';
import { SITE } from '@/data/site';
import { ABOUT_META, HELLO, SAY_HELLO, STICKERS, STORY, TEAM } from '@/data/about';

export const metadata: Metadata = {
  title: ABOUT_META.title,
  description: ABOUT_META.description,
  alternates: { canonical: '/about' },
};

function Sticker({ lines, tone, tilt }: { lines: readonly string[]; tone: string; tilt: number }) {
  return (
    <li className="ab-sticker" data-tone={tone} style={{ '--tilt': `${tilt}deg` } as React.CSSProperties}>
      {lines.map((l, i) => (
        <span key={l}>
          {i > 0 && <br />}
          {l}
        </span>
      ))}
    </li>
  );
}

export default function AboutPage() {
  return (
    <div className="ab">
      <JsonLd
        data={buildBreadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'About', url: '/about' },
        ])}
      />

      {/* 1. Hello */}
      <section className="container-page ab-hero" aria-labelledby="ab-title">
        <h1 id="ab-title" className="sr-only">
          About MGRTECH Solutions
        </h1>
        <AboutHello />
        <div className="ab-def">
          <div>
            <span className="ab-def-word">{HELLO.partOfSpeech}</span>
            <p className="ab-def-text">{HELLO.definition}</p>
          </div>
          <p className="ab-intro">{HELLO.intro}</p>
        </div>
      </section>

      {/* 2. Story */}
      <section className="container-page ab-band" aria-labelledby="ab-story">
        <Reveal className="ab-copy">
          <h2 id="ab-story" className="ab-h2">
            {STORY.heading}
          </h2>
          {STORY.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.08}>
          <figure className="ab-idea">
            <span className="eyebrow ab-idea-label">{STORY.idea.label}</span>
            <p className="ab-idea-text">{STORY.idea.text}</p>
            <figcaption className="ab-idea-sign">{STORY.idea.sign}</figcaption>
          </figure>
        </Reveal>
      </section>

      {/* 3. Team, by role */}
      <section className="container-page ab-band" aria-labelledby="ab-team">
        <Reveal className="ab-copy">
          <h2 id="ab-team" className="ab-h2">
            {TEAM.heading}
          </h2>
          {TEAM.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <ol className="ab-roles">
          {TEAM.roles.map((r, i) => (
            <Reveal as="li" key={r.role} delay={i * 0.06} className="ab-role">
              <div>
                <h3>{r.role}</h3>
                <p>{r.line}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* 4. Stickers */}
      <section className="container-page ab-stickers" aria-labelledby="ab-serious">
        <ul className="ab-sticker-row">
          {STICKERS.above.map((s) => (
            <Sticker key={s.lines.join(' ')} {...s} />
          ))}
        </ul>
        <h2 id="ab-serious" className="ab-big">
          {STICKERS.heading}
        </h2>
        <ul className="ab-sticker-row">
          {STICKERS.below.map((s) => (
            <Sticker key={s.lines.join(' ')} {...s} />
          ))}
        </ul>
      </section>

      {/* 5. Say hello (the footer below shows socials only on this page) */}
      <section className="ab-hello-band" aria-labelledby="ab-say">
        <div className="container-page ab-hello-inner">
          <h2 id="ab-say" className="ab-big" style={{ textAlign: 'left' }}>
            {SAY_HELLO.heading}
          </h2>
          <div className="ab-hello-links">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a className="ab-book" href={SITE.calUrl} target="_blank" rel="noopener noreferrer">
              {SAY_HELLO.bookLabel} &rarr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
