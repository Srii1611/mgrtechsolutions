'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Lens } from '@/components/industries/IndIcons';

/**
 * The trade page's big search bar. It types each of the trade's searches in
 * turn, holds, deletes and moves on. Decorative: the queries are also listed
 * for screen readers. Reduced motion shows the first query, still.
 */
export default function HeroSearch({ queries }: { queries: readonly string[] }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(queries[0] ?? '');

  useEffect(() => {
    if (reduce || queries.length === 0) return;
    let alive = true;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await wait(700);
      for (let k = 0; alive; k = (k + 1) % queries.length) {
        const t = queries[k];
        for (let i = 1; i <= t.length; i++) {
          if (!alive) return;
          setText(t.slice(0, i));
          await wait(45 + Math.random() * 45);
        }
        await wait(1700);
        for (let i = t.length; i >= 0; i--) {
          if (!alive) return;
          setText(t.slice(0, i));
          await wait(18);
        }
        await wait(300);
      }
    })();
    return () => {
      alive = false;
    };
  }, [queries, reduce]);

  return (
    <div className="ind-hs ind-rise" style={{ '--d': '.3s' } as React.CSSProperties}>
      <p className="eyebrow m-0">What your customers type</p>
      <div className="ind-sbar" aria-hidden="true">
        <Lens />
        <span className="ind-sbar-q">{text}</span>
        <span className="ind-caret" />
      </div>
      <ul className="sr-only">
        {queries.map((q) => (
          <li key={q}>{q}</li>
        ))}
      </ul>
    </div>
  );
}
