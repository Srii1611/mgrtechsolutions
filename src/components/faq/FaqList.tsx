'use client';

import { useState } from 'react';
import { FAQ_GROUPS } from '@/data/faq';

/** Questions are numbered 01..N straight through the groups. */
const FIRST_NUM = FAQ_GROUPS.map((_, gi) =>
  FAQ_GROUPS.slice(0, gi).reduce((sum, g) => sum + g.items.length, 1),
);
const pad = (x: number) => String(x).padStart(2, '0');

/**
 * The four numbered question groups on /faq. One answer open at a time (the
 * first starts open); the plus turns into a cross. Closed answers stay in the
 * HTML (collapsed, `visibility: hidden`), so crawlers and no-JS visitors still
 * get every answer, matching the FAQPage JSON-LD.
 */
export default function FaqList() {
  const [open, setOpen] = useState<string | null>(`${FAQ_GROUPS[0].id}-0`);

  return (
    <div className="container-page fq-groups">
      {FAQ_GROUPS.map((g, gi) => (
        <section key={g.id} id={g.id} className="fq-group" aria-labelledby={`${g.id}-title`}>
          <div className="fq-group-head">
            <span className="fq-group-num">{pad(gi + 1)}</span>
            <h2 id={`${g.id}-title`} className="fq-h2">
              {g.title}
            </h2>
          </div>
          <ol className="fq-items">
            {g.items.map((it, i) => {
              const key = `${g.id}-${i}`;
              const isOpen = open === key;
              return (
                <li key={key} className="fq-item" data-open={isOpen}>
                  <h3>
                    <button
                      type="button"
                      id={`q-${key}`}
                      aria-expanded={isOpen}
                      aria-controls={`a-${key}`}
                      onClick={() => setOpen(isOpen ? null : key)}
                      className="fq-q"
                    >
                      <span className="fq-n">{pad(FIRST_NUM[gi] + i)}</span>
                      <span className="fq-q-text">{it.q}</span>
                      <span className="fq-plus" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div id={`a-${key}`} role="region" aria-labelledby={`q-${key}`} className="fq-a">
                    <div>
                      <p>{it.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
