'use client';

import { useId, useState } from 'react';
import { Plus } from '@/components/industries/IndIcons';

/** FAQ accordion. Every answer stays in the DOM (collapsed by CSS grid rows), so it is crawlable. */
export default function IndFaq({ items }: { items: readonly { q: string; a: string }[] }) {
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="ind-qa" data-open={isOpen}>
            <h3>
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{f.q}</span>
                <span className="ind-plus" aria-hidden="true">
                  <Plus />
                </span>
              </button>
            </h3>
            <div className="ind-ans" id={`${base}-a${i}`} role="region" aria-labelledby={`${base}-q${i}`}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
