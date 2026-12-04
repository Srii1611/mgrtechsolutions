'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { ChevLeft, ChevRight } from '@/components/industries/IndIcons';
import type { WORK } from '@/data/industries';

/**
 * Recent work: a horizontal strip of real client sites, labeled LIVE / BUILT /
 * DEMO. Scrolls by touch, by the arrow buttons, or by dragging with a mouse.
 */
export default function WorkStrip({ items, heading }: { items: typeof WORK; heading: React.ReactNode }) {
  const reduce = useReducedMotion();
  const strip = useRef<HTMLUListElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });

  const by = (dir: number) => {
    const el = strip.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section aria-labelledby="ind-work-heading">
      <div className="container-page ind-work-head">
        <div>
          <p className="eyebrow m-0 mb-3 text-mist">Recent work</p>
          <h2 id="ind-work-heading" className="ind-h2 ind-grad">
            {heading}
          </h2>
        </div>
        <div className="ind-arrows">
          <button type="button" onClick={() => by(-1)} aria-label="Scroll recent work back">
            <ChevLeft />
          </button>
          <button type="button" onClick={() => by(1)} aria-label="Scroll recent work forward">
            <ChevRight />
          </button>
        </div>
      </div>
      <ul
        ref={strip}
        className="ind-strip"
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse' || !strip.current) return;
          drag.current = { down: true, x: e.clientX, left: strip.current.scrollLeft };
          strip.current.dataset.drag = 'true';
          strip.current.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current.down || !strip.current) return;
          strip.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
        }}
        onPointerUp={() => {
          drag.current.down = false;
          if (strip.current) strip.current.dataset.drag = 'false';
        }}
        onPointerCancel={() => {
          drag.current.down = false;
          if (strip.current) strip.current.dataset.drag = 'false';
        }}
      >
        {items.map((w) => (
          <li key={w.slug} className="ind-shot">
            <div className="ind-shot-img">
              <Image
                src={`/work/${w.slug}.webp`}
                alt={`${w.name} website`}
                fill
                sizes="(min-width: 768px) 440px, 78vw"
                draggable={false}
              />
              <span className="ind-status" data-live={w.status === 'LIVE'}>
                {w.status}
              </span>
            </div>
            <span className="ind-shot-meta">
              {w.meta} · {w.where}
            </span>
            <h3>{w.name}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
