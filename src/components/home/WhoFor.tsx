import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import { TRADE_ICONS } from '@/components/home/trade-icons';
import { AUDIENCE } from '@/data/home';
import { INDUSTRIES } from '@/data/industries';

/**
 * SECTION 01b — Who we build for (light). The home page's second section: a
 * visitor finds their trade before any sales copy, one tap from its page.
 *
 * Server Component; only Reveal is client code. Two columns at 375px, four
 * from `md`. The hover lift is `motion-safe:` only, so reduced motion gets no
 * transform at all (CLAUDE.md rule 5).
 */
export default function WhoFor() {
  return (
    <section
      id="who-we-build-for"
      className="scroll-mt-24 border-b border-cream-300 bg-cream-100 py-14 md:py-20"
      aria-labelledby="who-for-heading"
    >
      <div className="container-page">
        <Reveal>
          <p className="eyebrow text-accent-ink">{AUDIENCE.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="who-for-heading" className="h2-section mt-6 max-w-4xl text-forest-950">
            {AUDIENCE.headline}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-3xl text-[1.0625rem] leading-[1.7] text-ink-soft">{AUDIENCE.intro}</p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = TRADE_ICONS[ind.slug];
            return (
              <Reveal as="li" key={ind.slug} delay={(i % 4) * 0.05}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group flex h-full min-h-[8.5rem] flex-col justify-between gap-4 rounded-2xl border border-cream-300 bg-cream-50 p-4 hover:border-accent-ink motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 md:p-5"
                >
                  <span className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-100 text-accent-ink">
                      {Icon ? <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" /> : null}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-ink-soft group-hover:text-accent-ink"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[1rem] font-semibold leading-snug text-forest-950 md:text-[1.0625rem]">
                    {ind.name}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={0.1}>
          <p className="mt-8 text-[1rem] leading-[1.6] text-ink-soft">
            {AUDIENCE.otherLead}{' '}
            <Link
              href="/contact"
              className="font-medium text-accent-ink underline underline-offset-4"
            >
              {AUDIENCE.otherLink}
              <ArrowRight className="ml-1 inline h-4 w-4 align-[-0.15em]" aria-hidden="true" />
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
