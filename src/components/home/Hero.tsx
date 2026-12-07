import { PhoneCall } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import { HERO } from '@/data/home';
import { CTA, SITE } from '@/data/site';
import MetroWestMap from '@/components/motion/MetroWestMap';
import StrokeText from '@/components/motion/StrokeText';
import WhoFor from '@/components/home/WhoFor';

/** SECTION 01 — Hero (dark). Full-bleed on forest-950 (the header colour on every page): wireframe-ball canvas,
 *  radial accent glow, then a left-to-right scrim, in that paint order.
 *
 *  Background (Srii, 2026-12-07): a dot map of MetroWest from Census town
 *  boundaries, with the eight towns we serve lit and a line arcing into
 *  Ashland every few seconds. It replaces the wireframe ball, says "local"
 *  where the ball said nothing, and runs near full strength on the right
 *  while the scrim keeps the copy side dark.
 *
 *  Trimmed the same day: no longer a full screen tall, and the trade strip
 *  (WhoFor) sits inside the hero's bottom edge instead of in its own band. */
export default function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-forest-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[50%] opacity-75 [mask-image:linear-gradient(to_bottom,transparent,black_30%)] md:top-0 md:opacity-80 md:[mask-image:none] lg:opacity-100"
      >
        <MetroWestMap focusX={0.8} />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 30%, color-mix(in srgb, var(--color-accent) 8%, transparent), transparent)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, color-mix(in srgb, var(--color-forest-950) 88%, transparent) 0%, color-mix(in srgb, var(--color-forest-950) 70%, transparent) 45%, color-mix(in srgb, var(--color-forest-950) 25%, transparent) 62%, transparent 72%)',
        }}
      />

      <div className="container-page relative pb-8 pt-10 md:pb-10 md:pt-12">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-mist">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {HERO.eyebrow}
          </p>
        </Reveal>

        {/* No <Reveal> here: StrokeText runs its own per-letter entrance,
            and stacking a second fade-up on top of it double-animates. */}
        <h1 className="h1-hero mt-5 max-w-5xl text-[clamp(2.5rem,5vw,4.25rem)] text-cream-50">
          <StrokeText text={HERO.headline} />
          <br />
          <StrokeText
            text={HERO.headlineAccent}
            className="text-accent"
            startIndex={HERO.headline.replace(/ /g, '').length}
          />
        </h1>

        <Reveal delay={0.1}>
          <p className="lede mt-5 max-w-2xl text-cream-100 md:mt-6">{HERO.lede}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-forest-950 transition-transform hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
            >
              {CTA.review}
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-forest-700 px-6 py-3 font-medium text-cream-50 transition-colors hover:border-accent"
            >
              <PhoneCall className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Call {SITE.phone}
            </a>
            <a href="#work" className="hidden font-medium text-mist sm:inline underline decoration-forest-700 underline-offset-4 transition-colors hover:text-accent">
              {CTA.work} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </Reveal>
      </div>

      <WhoFor />
    </section>
  );
}
