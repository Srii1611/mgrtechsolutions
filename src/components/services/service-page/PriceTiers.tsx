import Reveal from '@/components/motion/Reveal';
import { Bullets } from '@/components/services/website-design/WdBits';
import Link from 'next/link';
import {
  HOURLY_LINE,
  PRICES,
  TIERS,
  money,
  perMonth,
  tierOf,
  priceParts,
  type PriceTier,
  type ServiceKey,
} from '@/data/prices';

const GROUP_HEADING: Partial<Record<ServiceKey, string>> = {
  care: 'Care plans, billed monthly. Hosting is included.',
};

/** A line under a group that explains a fee that sits outside the tiers. */
function groupNote(service: ServiceKey): string | null {
  if (service === 'care') {
    // Build + plan shown as one package: the first-year total for the featured build with basic Care.
    const build = tierOf('website', 'system');
    const care = tierOf('care', 'care');
    const year = (build.oneTime ?? 0) + (care.monthly ?? 0) * 12;
    return `Year one with ${build.name} and ${care.name}: ${money(build.oneTime ?? 0)} + 12 × ${perMonth(care.monthly ?? 0)} = ${money(year)}. After that, just the monthly plan.`;
  }
  if (service === 'seo') return `Every plan starts with a one-time ${money(PRICES.seo.setup)} setup.`;
  if (service === 'ads')
    return `Ads start with one ${money(PRICES.ads.jumpstart)} Jumpstart, whether you run one platform or both. Ad spend is always paid to Google and Meta directly.`;
  return null;
}

function TierCard({ service, tier }: { service: ServiceKey; tier: PriceTier }) {
  const { lead, main, sub } = priceParts(tier);
  const required = service === 'commerce' && tier.id === PRICES.commerce.care.id;
  return (
    <article className={`wd-plan${tier.featured ? ' wd-hl' : ''}`}>
      {tier.featured && <span className="wd-badge">Featured</span>}
      <span className="wd-ptag">{tier.name}</span>
      {lead && <p className="wd-pnote wd-plead-from">{lead}</p>}
      <p className={main.length > 7 ? 'wd-price wd-price-long' : 'wd-price'}>{main}</p>
      <p className="wd-pnote">{sub}</p>
      <Bullets items={tier.includes} />
      {!required && (
        <a className="wd-tier-link" href="#contact">
          Start with this plan <span aria-hidden="true">&rarr;</span>
        </a>
      )}
    </article>
  );
}

function TierGrid({ service, heading }: { service: ServiceKey; heading?: string }) {
  // A store always comes with Commerce care, so it sits beside the two packages.
  const tiers: readonly PriceTier[] = service === 'commerce' ? [...TIERS.commerce, PRICES.commerce.care] : TIERS[service];
  const note = groupNote(service);
  return (
    <div className="wd-tiergroup">
      {heading && <h3 className="wd-tiers-h">{heading}</h3>}
      <div className={`wd-plans sp-plans-${tiers.length}`}>
        {tiers.map((t) => (
          <TierCard key={t.id} service={service} tier={t} />
        ))}
      </div>
      {note && <p className="wd-note wd-tiers-note">{note}</p>}
    </div>
  );
}

/** Open /pricing with this service's featured plan ticked (a website also gets Care, the default package). */
function addOthersHref(service: ServiceKey): string {
  const featured = TIERS[service].find((t) => t.featured) ?? TIERS[service][0];
  const q = new URLSearchParams();
  if (service === 'website') {
    q.set('site', featured.id);
    q.set('care', 'care');
  } else {
    q.set(service === 'commerce' ? 'store' : service, featured.id);
  }
  return `/pricing?${q.toString()}`;
}

/**
 * The price cards for a service, read straight from src/data/prices.ts: the
 * featured tier is raised and dark, each card links to the page's Get started
 * section, and work outside the agreed scope is always quoted first.
 */
export default function PriceTiers({ service, alsoShow = [] }: { service: ServiceKey; alsoShow?: readonly ServiceKey[] }) {
  const groups = [service, ...alsoShow];
  return (
    <Reveal>
      {groups.map((g) => (
        <TierGrid key={g} service={g} heading={groups.length > 1 ? GROUP_HEADING[g] ?? PRICES[g].label : undefined} />
      ))}
      <p className="wd-note wd-hourly">
        Work outside what we agreed is always quoted first, at {HOURLY_LINE}.
      </p>
      <aside className="wd-addmore" aria-label="Build a package">
        <div>
          <p className="wd-addmore-h">{service === 'website' ? 'Need more than a website?' : 'Want to combine services?'}</p>
          <p className="wd-addmore-p">
            {service === 'website'
              ? 'Add SEO, ads, social or automation and see your total, up front and per month.'
              : 'Add a website or other services and see your total, up front and per month.'}
          </p>
        </div>
        <Link className="wd-addmore-btn" href={addOthersHref(service)}>
          Add other services and see your total <span aria-hidden="true">&rarr;</span>
        </Link>
      </aside>
    </Reveal>
  );
}
