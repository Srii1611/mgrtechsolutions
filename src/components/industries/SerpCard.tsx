'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { Arrow, Lens } from '@/components/industries/IndIcons';

/**
 * A hub card. Its search mock types the trade's first query, then "Your
 * business" climbs from #3 to #1. Plays once when the card scrolls into view
 * and again on mouse hover. A soft spotlight follows the pointer. With
 * reduced motion the query and the #1 spot are simply shown.
 */
export default function SerpCard({
  index,
  href,
  name,
  text,
  query,
}: {
  index: number;
  href: string;
  name: string;
  text: string;
  query: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const run = useRef(0);
  const [typed, setTyped] = useState(query);
  const [ranked, setRanked] = useState(true);

  /** Stops any typing in progress (a newer run, or unmount). */
  const cancel = useCallback(() => {
    run.current += 1;
  }, []);

  const play = useCallback(async () => {
    if (reduce) return;
    const id = ++run.current;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    setRanked(false);
    setTyped('');
    for (let i = 1; i <= query.length; i++) {
      if (run.current !== id) return;
      setTyped(query.slice(0, i));
      await wait(38 + Math.random() * 40);
    }
    await wait(350);
    if (run.current === id) setRanked(true);
  }, [query, reduce]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    setTyped('');
    setRanked(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setTimeout(play, 250 + (index % 4) * 70);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancel();
    };
  }, [play, cancel, reduce, index]);

  return (
    <div
      ref={ref}
      className="ind-card"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') play();
      }}
    >
      <div className="ind-card-top">
        <span className="ind-card-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="ind-corner" aria-hidden="true">
          <Arrow />
        </span>
      </div>

      <div className="ind-serp" data-ranked={ranked} aria-hidden="true">
        <div className="ind-sbar">
          <Lens />
          <span className="ind-sbar-q">{typed}</span>
          <span className="ind-caret" />
        </div>
        <div className="ind-ranks">
          <ol>
            <li>1</li>
            <li>2</li>
            <li>3</li>
          </ol>
          <div className="ind-rows">
            <div className="ind-res r1">
              <span className="ind-res-dot" />
              <i style={{ width: '58%' }} />
            </div>
            <div className="ind-res r2">
              <span className="ind-res-dot" />
              <i style={{ width: '44%' }} />
            </div>
            <div className="ind-res you">
              <span className="ind-res-dot" />
              <b>Your business</b>
              <em>Call</em>
            </div>
          </div>
        </div>
      </div>

      <h2>
        <Link href={href} className="ind-card-link">
          {/* The hover nudge moves this span, never the h2 or the link: a transform there would
              shrink the link's full-card ::after overlay to the title (taps on the card did nothing). */}
          <span className="ind-card-name">{name}</span>
        </Link>
      </h2>
      <p>{text}</p>
      <span className="ind-btn ind-btn-ghost" aria-hidden="true">
        Learn more <Arrow />
      </span>
    </div>
  );
}
