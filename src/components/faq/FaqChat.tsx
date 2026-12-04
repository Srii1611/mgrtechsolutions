'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { FAQ_CHAT } from '@/data/faq';

const TYPE_MS = 900; // typing dots before each bubble
const GAP_MS = 600; // pause after a bubble lands
const HOLD_MS = 6000; // full thread stays up before the loop restarts
const RESTART_MS = 700;

/**
 * The hero chat window on /faq. Bubbles appear one at a time after a typing
 * indicator, then the thread clears and loops. Every bubble's slot is always
 * rendered (hidden until shown), so the window never changes height and the
 * headline beside it never moves.
 *
 * Screen readers get the whole conversation once as a list; the animated
 * window is decorative. Reduced motion: the whole thread shows, no animation.
 * The loop only runs while the window is on screen.
 */
export default function FaqChat() {
  const reduce = useReducedMotion();
  const total = FAQ_CHAT.thread.length;
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || !onScreen) return;
    let t: ReturnType<typeof setTimeout>;
    if (typing) {
      t = setTimeout(() => {
        setTyping(false);
        setShown((n) => n + 1);
      }, TYPE_MS);
    } else if (shown >= total) {
      t = setTimeout(() => setShown(0), HOLD_MS);
    } else {
      t = setTimeout(() => setTyping(true), shown === 0 ? RESTART_MS : GAP_MS);
    }
    return () => clearTimeout(t);
  }, [reduce, onScreen, typing, shown, total]);

  const visible = reduce ? total : shown;

  return (
    <div ref={ref} className="fq-chat">
      <ol className="sr-only" aria-label="Example conversation">
        {FAQ_CHAT.thread.map((m) => (
          <li key={m.text} lang={'lang' in m ? m.lang : undefined}>
            {m.from === 'us' ? `${FAQ_CHAT.name}: ` : 'Customer: '}
            {m.text}
          </li>
        ))}
      </ol>

      <div aria-hidden="true">
        <div className="fq-chat-head">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
          <img src="/brand/mgrtech-mark-compact-on-dark.svg" alt="" width={34} height={34} />
          <div>
            <b>{FAQ_CHAT.name}</b>
            <span>{FAQ_CHAT.status}</span>
          </div>
        </div>
        <div className="fq-chat-body">
          {FAQ_CHAT.thread.map((m, i) => (
            <div key={m.text} className="fq-slot" data-from={m.from}>
              <p className="fq-bubble" data-shown={i < visible}>
                {m.text}
              </p>
              {!reduce && typing && i === shown && (
                <span className="fq-typing">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
