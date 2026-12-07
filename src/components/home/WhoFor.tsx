import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { TRADE_ICONS } from '@/components/home/trade-icons';
import { AUDIENCE } from '@/data/home';
import { INDUSTRIES } from '@/data/industries';

/**
 * Who we build for: a strip of trade cards along the bottom edge of the hero
 * (Srii, 2026-12-07: "a small strip animation", replacing an eight-card grid
 * that took most of a screen). The cards drift sideways in a marquee; each is
 * a link to its industry page and carries the old grid's icon tile and arrow,
 * so it reads as clickable.
 *
 * Pure CSS (`.trade-marquee` in globals.css), so this stays a Server
 * Component. The list renders twice so the loop is seamless; the copy is
 * aria-hidden and its links leave the tab order, so screen readers and
 * keyboard users meet each trade once. Hover or focus pauses the drift;
 * reduced motion stops it and the strip scrolls by hand instead.
 */
export default function WhoFor() {
  return (
    <div
      id="who-we-build-for"
      role="region"
      aria-labelledby="who-for-heading"
      className="relative scroll-mt-24 border-t border-forest-800 py-4 md:py-5"
    >
      <h2 id="who-for-heading" className="eyebrow container-page mb-3 text-mist">
        {AUDIENCE.eyebrow}
      </h2>

      <div className="trade-marquee">
        <div className="trade-marquee__track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="flex shrink-0 items-stretch gap-3 pr-3"
              aria-hidden={copy === 1 ? true : undefined}
              aria-label={copy === 0 ? 'Trades we build for' : undefined}
            >
              {INDUSTRIES.map((ind) => {
                const Icon = TRADE_ICONS[ind.slug];
                return (
                  <li key={ind.slug}>
                    <Link
                      href={`/industries/${ind.slug}`}
                      tabIndex={copy === 1 ? -1 : undefined}
                      className="group flex h-full items-center gap-3 whitespace-nowrap rounded-2xl border border-forest-700 bg-forest-900 py-2.5 pl-2.5 pr-4 text-[1rem] font-semibold text-cream-50 transition-colors hover:border-accent focus-visible:border-accent md:py-3 md:pl-3 md:pr-5 md:text-[1.0625rem]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-accent-ink md:h-11 md:w-11">
                        {Icon ? <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} aria-hidden="true" /> : null}
                      </span>
                      {ind.name}
                      <ArrowUpRight
                        className="h-4 w-4 text-mist transition-colors group-hover:text-accent"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/contact"
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="flex h-full items-center gap-2 whitespace-nowrap rounded-2xl border border-dashed border-forest-700 px-5 text-[1rem] font-semibold text-accent transition-colors hover:border-accent md:text-[1.0625rem]"
                >
                  {AUDIENCE.otherLead}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
