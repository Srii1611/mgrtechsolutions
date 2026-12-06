'use client';

import { useState } from 'react';
import Link from 'next/link';
import NumberFlow from '@number-flow/react';
import './package-builder.css';
import { CTA, SITE } from '@/data/site';
import { money } from '@/data/prices';
import { INDUSTRIES } from '@/data/industries';
import { STARTER, TRADE_PACKAGES } from '@/data/packages';
import { GROUPS, optionPrice, toQuery, totals, type GroupKey, type Selection } from '@/lib/package';

const TRADES = INDUSTRIES.map((x) => ({ slug: x.slug, label: x.short }));

const USD = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } as const;

/**
 * A total that rolls to its new value, with a +/- amount chip that flashes on
 * each change (feedback 2026-12-05: the math did not feel instant). The chip
 * is keyed per change so its CSS animation replays; screen readers get the
 * total from the live region, so the chip is hidden from them.
 */
function Figure({ value }: { value: number }) {
  const [prev, setPrev] = useState(value);
  const [chip, setChip] = useState<{ d: number; n: number } | null>(null);
  if (value !== prev) {
    // Adjusting state during render, React's pattern for reacting to a prop change.
    setPrev(value);
    setChip((c) => ({ d: value - prev, n: (c?.n ?? 0) + 1 }));
  }
  return (
    <b>
      <NumberFlow value={value} locales="en-US" format={USD} />
      {chip && (
        <span key={chip.n} className="pb-delta" data-dir={chip.d > 0 ? 'up' : 'down'} aria-hidden="true">
          {chip.d > 0 ? '+' : '−'}
          {money(Math.abs(chip.d))}
        </span>
      )}
    </b>
  );
}

function same(a: Selection, b: Selection): boolean {
  return GROUPS.every((g) => (a[g.key] ?? '') === (b[g.key] ?? ''));
}

/**
 * Pick services, see the real total (approved prototype v2, 2026-12-04:
 * https://claude.ai/artifact/A2Tv4sPkb1DQmfQApTG42L). Used on /pricing (with the
 * trade row) and on every industry page (opened on that trade's package).
 * Up front and per month are the big numbers; year one is a smaller line.
 * "Send me this package" opens the contact form with the picks filled in.
 */
export default function PackageBuilder({
  initial,
  reset,
  showTrades = false,
  framed = false,
  idPrefix = 'pb',
}: {
  initial: Selection;
  /** Shown as a "Reset" link when the selection drifts from it. */
  reset?: { label: string; selection: Selection };
  showTrades?: boolean;
  /** Draw the builder on its own cream panel (for dark pages). */
  framed?: boolean;
  idPrefix?: string;
}) {
  const [sel, setSel] = useState<Selection>(initial);
  const t = totals(sel);
  const pick = (key: GroupKey, id: string) => setSel((s) => ({ ...s, [key]: id || undefined }));
  const query = toQuery(sel);

  return (
    <div className={`pb${framed ? ' pb-framed' : ''}`}>
      {showTrades && (
        <div className="pb-presets">
          <p className="pb-eyebrow" id={`${idPrefix}-trades`}>Start from your trade</p>
          <div className="pb-row" role="group" aria-labelledby={`${idPrefix}-trades`}>
            {TRADES.map((x) => (
              <button
                key={x.slug}
                type="button"
                className="pb-preset"
                aria-pressed={same(sel, TRADE_PACKAGES[x.slug].selection)}
                onClick={() => setSel(TRADE_PACKAGES[x.slug].selection)}
              >
                {x.label}
              </button>
            ))}
          </div>
          <div className="pb-row" role="group" aria-label="Other starting points">
            <button type="button" className="pb-preset" aria-pressed={same(sel, STARTER)} onClick={() => setSel(STARTER)}>
              Just a website
            </button>
            <button type="button" className="pb-preset" aria-pressed={t.empty} onClick={() => setSel({})}>
              Clear all
            </button>
          </div>
        </div>
      )}

      <div className="pb-grid">
        <form className="pb-groups" aria-label="Choose your services" onSubmit={(e) => e.preventDefault()}>
          {GROUPS.map((g) => (
            <fieldset key={g.key} className="pb-group">
              <legend>
                <span className="pb-gtitle">{g.title}</span>
                <span className="pb-gmeta">{g.meta}</span>
              </legend>
              <div className="pb-opts">
                {g.tiers.map((tier) => {
                  const id = `${idPrefix}-${g.key}-${tier.id}`;
                  return (
                    <label key={tier.id} className="pb-opt" htmlFor={id}>
                      <input
                        type="radio"
                        id={id}
                        name={`${idPrefix}-${g.key}`}
                        checked={sel[g.key] === tier.id}
                        onChange={() => pick(g.key, tier.id)}
                      />
                      <span>
                        <b>{tier.name}</b>
                        <i>{optionPrice(g.key, tier)}</i>
                        {tier.from ? <small>Quoted on a call</small> : tier.launch ? <small>{tier.launch}</small> : null}
                      </span>
                    </label>
                  );
                })}
                <label className="pb-opt pb-none" htmlFor={`${idPrefix}-${g.key}-none`}>
                  <input
                    type="radio"
                    id={`${idPrefix}-${g.key}-none`}
                    name={`${idPrefix}-${g.key}`}
                    checked={!sel[g.key]}
                    onChange={() => pick(g.key, '')}
                  />
                  <span>
                    <b>{g.none}</b>
                    <i>{money(0)}</i>
                  </span>
                </label>
              </div>
              {g.note && <p className="pb-gnote">{g.note}</p>}
            </fieldset>
          ))}
        </form>

        <aside className="pb-sum" aria-label="Your total">
          <div className="pb-totals" aria-live="polite">
            <div className="pb-tot">
              <span className="pb-eyebrow">Up front</span>
              <Figure value={t.upfront} />
              <small>one-time</small>
            </div>
            <div className="pb-tot pb-mo">
              <span className="pb-eyebrow">Per month</span>
              <Figure value={t.monthly} />
              <small>billed monthly</small>
            </div>
          </div>
          <p className="pb-year">
            {t.empty ? (
              'Pick a service to see your total.'
            ) : (
              <>
                Year one:{' '}
                <b>
                  {money(t.upfront)} + 12 × {money(t.monthly)} ={' '}
                  <NumberFlow value={t.yearOne} locales="en-US" format={USD} />
                </b>
                . After that, just the monthly.
              </>
            )}
          </p>
          <ul className="pb-lines">
            {t.lines.map((l) => (
              <li key={l.key}>
                <span>{l.name}</span>
                <span>{l.price}</span>
              </li>
            ))}
            {t.quoted.map((l) => (
              <li key={l.key} className="pb-q">
                <span>{l.name}</span>
                <span>{l.price}</span>
              </li>
            ))}
            {t.empty && <li className="pb-empty">Nothing picked yet.</li>}
          </ul>
          <div className="pb-fine">
            {t.quoted.length > 0 && <span>Items marked “from” are quoted on a call and are not in the totals.</span>}
            {t.hasAds && <span>Ad spend goes to Google and Meta directly and is not included.</span>}
            <span>No discounts or crossed-out prices. These are the prices.</span>
          </div>
          {reset && !same(sel, reset.selection) && (
            <button type="button" className="pb-reset" onClick={() => setSel(reset.selection)}>
              {reset.label}
            </button>
          )}
          <Link className="pb-cta" href={query ? `/contact?${query}` : '/contact'}>
            Send me this package
          </Link>
          <a className="pb-call" href={SITE.phoneHref}>
            or call {SITE.phone}
          </a>
          <p className="pb-alt">
            Not sure yet? <Link href="/#contact">{CTA.review}</Link> first.
          </p>
        </aside>
      </div>
    </div>
  );
}
