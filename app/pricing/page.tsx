import type { Metadata } from 'next';
import Link from 'next/link';
import PackageBuilder from '@/components/pricing/PackageBuilder';
import { STARTER } from '@/data/packages';
import { HOURLY_LINE } from '@/data/prices';
import { parseSelection } from '@/lib/package';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Every price is the real price. Pick a website, add SEO, ads, social or automation, and see what it costs up front and per month.',
  alternates: { canonical: '/pricing' },
};

/**
 * Pricing: the package builder with the trade row (approved prototype v2,
 * 2026-12-04, https://claude.ai/artifact/A2Tv4sPkb1DQmfQApTG42L). A service
 * page's "Add other services" link opens it with that plan ticked
 * (/pricing?site=system&care=care); with no query it opens on The System + Care.
 */
export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const fromQuery = parseSelection(await searchParams);
  const initial = Object.keys(fromQuery).length ? fromQuery : STARTER;

  return (
    <>
      <section className="on-dark dot-grid bg-forest-950 pb-14 pt-24 text-cream-50 md:pb-16 md:pt-32">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="eyebrow text-mist">
            <Link href="/" className="transition-colors hover:text-accent">
              HOME
            </Link>
            <span className="mx-2 text-forest-700" aria-hidden="true">
              /
            </span>
            <span className="text-accent">PRICING</span>
          </nav>
          <h1 className="mt-6 max-w-[16ch] text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance] md:text-[clamp(3.5rem,6.4vw,5rem)]">
            Pick what you need. <span className="text-accent">See the real total.</span>
          </h1>
          <p className="mt-6 max-w-[58ch] text-[1rem] leading-relaxed text-mist md:text-[1.125rem]">
            Every number here is the price you pay. Choose a website, add the monthly services you want, and the total
            updates as you go. Up front and per month are shown separately, because that is how you budget.
          </p>
        </div>
      </section>

      <section className="bg-cream-100 pb-16 pt-10 md:pb-24 md:pt-12" aria-label="Build your package">
        <div className="container-page grid gap-8">
          {/* key: a new query (for example from another service page) restarts the builder on that selection */}
          <PackageBuilder key={JSON.stringify(initial)} initial={initial} showTrades idPrefix="pricing" />
          <p className="text-[0.9375rem] text-ink-soft">
            Work outside what we agreed is always quoted first, at {HOURLY_LINE}. Want the details behind a price? Each
            service page explains what is included:{' '}
            <Link href="/services/website-design#pricing" className="text-accent-ink underline underline-offset-4">
              Website Design
            </Link>
            ,{' '}
            <Link href="/services/seo#pricing" className="text-accent-ink underline underline-offset-4">
              SEO
            </Link>
            ,{' '}
            <Link href="/services/google-ads#pricing" className="text-accent-ink underline underline-offset-4">
              Google Ads
            </Link>
            ,{' '}
            <Link href="/services/social-media#pricing" className="text-accent-ink underline underline-offset-4">
              Social Media
            </Link>
            ,{' '}
            <Link href="/services/ai-automation#pricing" className="text-accent-ink underline underline-offset-4">
              AI Automation
            </Link>{' '}
            and{' '}
            <Link href="/services/ecommerce#pricing" className="text-accent-ink underline underline-offset-4">
              E-commerce
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
