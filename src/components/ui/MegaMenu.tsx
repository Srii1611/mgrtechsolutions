'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import MenuArt from '@/components/ui/MenuArt';
import {
  INDUSTRY_MENU,
  SERVICE_MENU,
  type IndustryMenuItem,
  type ServiceMenuItem,
} from '@/data/nav-menu';
import './mega-menu.css';

type Kind = 'services' | 'industries';

const SERVICES = SERVICE_MENU.flatMap((g) => g.items);

/**
 * The Services / Industries mega-menu panel (approved prototype 2026-12-04).
 * Left: the list, with one highlight that slides to the hovered or focused
 * item. Right: a preview of that item. Up/Down move through the list and
 * Escape closes (handled by the parent through `onEscape`).
 */
export default function MegaMenu({
  kind,
  pathname,
  reduce,
  focusFirst,
  onNavigate,
  onEscape,
}: {
  kind: Kind;
  pathname: string;
  reduce: boolean;
  /** Move focus to the first item on open (keyboard opened it). */
  focusFirst: boolean;
  onNavigate: (e: React.MouseEvent, href: string) => void;
  onEscape: () => void;
}) {
  const links = kind === 'services' ? SERVICES.map((s) => s.link) : INDUSTRY_MENU.map((i) => i.link);
  // Start on the current page's item when it is in this menu.
  const [active, setActive] = useState(() => links.find((l) => l === pathname) ?? links[0]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusFirst) listRef.current?.querySelector<HTMLAnchorElement>('a[data-item]')?.focus();
  }, [focusFirst]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onEscape();
      return;
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const items = Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>('a[data-item]') ?? []);
    const i = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (i < 0) return;
    e.preventDefault();
    items[e.key === 'ArrowDown' ? Math.min(items.length - 1, i + 1) : Math.max(0, i - 1)].focus();
  };

  const item = (name: string, link: string) => {
    const on = active === link;
    const current = pathname === link;
    return (
      <li key={link}>
        <Link
          href={link}
          data-item
          aria-current={current ? 'page' : undefined}
          onClick={(e) => onNavigate(e, link)}
          onMouseEnter={() => setActive(link)}
          onFocus={() => setActive(link)}
          className={`relative isolate flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            on || current ? 'text-cream-50' : 'text-cream-50/75'
          }`}
        >
          {on && (
            <motion.span
              layoutId={`mega-hl-${kind}`}
              aria-hidden="true"
              className="absolute inset-0 -z-10 rounded-xl bg-cream-50/[0.09]"
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <span className="flex items-center gap-2">
            {current && (
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
            )}
            {name}
          </span>
          <span
            aria-hidden="true"
            className={`text-accent transition-[opacity,transform] duration-200 ${on ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'}`}
          >
            &rarr;
          </span>
        </Link>
      </li>
    );
  };

  return (
    // The ::before strip bridges the gap under the pill, so moving the
    // pointer from the label down into the panel never leaves the menu.
    <div
      onKeyDown={onKeyDown}
      className="absolute left-1/2 top-full z-50 mt-3 grid w-[min(47rem,calc(100vw-2rem))] -translate-x-1/2 grid-cols-[minmax(0,15.5rem)_minmax(0,1fr)] gap-2 rounded-[1.375rem] border border-white/12 bg-ink-950/95 p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-['']"
    >
      <div ref={listRef} className="flex flex-col gap-3.5 px-1.5 py-2.5">
        {kind === 'services' ? (
          SERVICE_MENU.map((g) => (
            <div key={g.heading}>
              <p className="eyebrow px-3 pb-1.5 text-mist">{g.heading}</p>
              <ul className="flex flex-col gap-0.5">{g.items.map((s) => item(s.name, s.link))}</ul>
            </div>
          ))
        ) : (
          <>
            <div>
              <p className="eyebrow px-3 pb-1.5 text-mist">INDUSTRIES WE SERVE</p>
              <ul className="flex flex-col gap-0.5">{INDUSTRY_MENU.map((s) => item(s.name, s.link))}</ul>
            </div>
            <Link
              href="/industries"
              onClick={(e) => onNavigate(e, '/industries')}
              className="mx-1.5 border-t border-white/10 px-1.5 pt-3 text-sm text-accent transition-colors hover:text-mint-300"
            >
              All industries &rarr;
            </Link>
          </>
        )}
      </div>

      <div className="mm-preview">
        <motion.div
          key={active}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
          className="flex h-full flex-col gap-3.5"
        >
          {kind === 'services' ? (
            <ServicePreview item={SERVICES.find((s) => s.link === active)!} onNavigate={onNavigate} />
          ) : (
            <IndustryPreview item={INDUSTRY_MENU.find((s) => s.link === active)!} reduce={reduce} onNavigate={onNavigate} />
          )}
        </motion.div>
      </div>
    </div>
  );
}

function ServicePreview({
  item,
  onNavigate,
}: {
  item: ServiceMenuItem;
  onNavigate: (e: React.MouseEvent, href: string) => void;
}) {
  return (
    <>
      <span className="mm-eyebrow">{item.name.toUpperCase()}</span>
      <div className="mm-art">
        <MenuArt art={item.art} />
      </div>
      <p className="mm-head">
        {item.head} <span>{item.accent}</span>
      </p>
      <p className="mm-lede">{item.lede}</p>
      <Link href={item.link} tabIndex={-1} onClick={(e) => onNavigate(e, item.link)} className="mm-cta">
        See {item.name} <span aria-hidden="true">&rarr;</span>
      </Link>
    </>
  );
}

function IndustryPreview({
  item,
  reduce,
  onNavigate,
}: {
  item: IndustryMenuItem;
  reduce: boolean;
  onNavigate: (e: React.MouseEvent, href: string) => void;
}) {
  return (
    <>
      <span className="mm-eyebrow">WHAT THEIR CUSTOMERS SEARCH</span>
      <div className="mm-search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="shrink-0">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="sr-only">Example search: {item.queries[0]}</span>
        <TypedQueries queries={item.queries} reduce={reduce} />
      </div>
      <div className="mm-result">
        <span className="mm-pin" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
          </svg>
        </span>
        <div>
          <b>{item.name}</b>
          <small>{item.card}</small>
        </div>
      </div>
      <ul className="mm-chips" aria-label="More searches">
        {item.queries.map((q) => (
          <li key={q}>{q}</li>
        ))}
      </ul>
      <Link href={item.link} tabIndex={-1} onClick={(e) => onNavigate(e, item.link)} className="mm-cta">
        See the {item.name} page <span aria-hidden="true">&rarr;</span>
      </Link>
    </>
  );
}

/** Types each query, deletes it, moves to the next. Decorative. */
function TypedQueries({ queries, reduce }: { queries: readonly string[]; reduce: boolean }) {
  const [text, setText] = useState(reduce ? queries[0] : '');

  useEffect(() => {
    if (reduce) return;
    let qi = 0;
    let ci = 0;
    let deleting = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const q = queries[qi];
      if (!deleting) {
        ci += 1;
        setText(q.slice(0, ci));
        if (ci >= q.length) {
          deleting = true;
          t = setTimeout(tick, 1400);
          return;
        }
        t = setTimeout(tick, 55);
      } else {
        ci -= 1;
        setText(q.slice(0, ci));
        if (ci <= 0) {
          deleting = false;
          qi = (qi + 1) % queries.length;
          t = setTimeout(tick, 250);
          return;
        }
        t = setTimeout(tick, 22);
      }
    };
    t = setTimeout(tick, 200);
    return () => clearTimeout(t);
  }, [queries, reduce]);

  return (
    <span aria-hidden="true">
      {text}
      <span className="mm-caret" />
    </span>
  );
}
