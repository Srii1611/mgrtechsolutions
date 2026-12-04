'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { HELLO_WORDS } from '@/data/about';

/**
 * The huge greeting at the top of /about. It cycles hello → olá → hola,
 * each word rising in. Screen readers get all three once; the cycling word
 * is decorative. Reduced motion: "hello." stays put.
 */
export default function AboutHello() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % HELLO_WORDS.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);

  const word = HELLO_WORDS[reduce ? 0 : i];

  return (
    <p className="ab-hello">
      <span className="sr-only">{HELLO_WORDS.map((w) => w.text).join(' ')}</span>
      <span key={word.text} lang={word.lang} aria-hidden="true" className="ab-hello-word">
        {word.text}
      </span>
    </p>
  );
}
