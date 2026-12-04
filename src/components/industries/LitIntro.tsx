'use client';

import { useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';

/**
 * The intro paragraph lights up word by word as it scrolls up the screen
 * (Framer Motion useScroll). The full text is always in the DOM, so it reads
 * the same for screen readers and search. Reduced motion: all lit.
 */
export default function LitIntro({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setLit(Math.round(Math.min(1, Math.max(0, p)) * words.length));
  });

  return (
    <p ref={ref} className="ind-lit">
      {words.map((w, i) => (
        <span key={i} className="ind-lit-w" data-on={reduce || i < lit}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}
