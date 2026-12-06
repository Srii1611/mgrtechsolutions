'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { getLenisInstance } from '@/lib/lenis-instance';
import { INDUSTRY_MENU, SERVICE_MENU } from '@/data/nav-menu';
import { SITE } from '@/data/site';
import { NAV_ITEMS } from '@/components/ui/nav-items';

/**
 * Click handler for every nav link. Next's `<Link>` does nothing when the
 * href is the current URL, so for the current page this scrolls to the hash
 * target (or the top) instead. A real route change is left alone;
 * `SmoothScroll` lands it once the new page mounts. `onDone` closes menus.
 */
export function useNavClick(onDone: () => void) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (e: React.MouseEvent, href: string) => {
    onDone();

    const [path, hash] = href.split('#');
    const targetPath = path === '' ? '/' : path;
    if (targetPath !== pathname) return;

    e.preventDefault();
    const lenis = getLenisInstance();
    const target = hash ? document.getElementById(hash) : null;

    if (target) {
      if (lenis) lenis.scrollTo(target, { immediate: Boolean(reduce) });
      else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    } else {
      if (lenis) lenis.scrollTo(0, { immediate: Boolean(reduce) });
      else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }

    window.history.replaceState(null, '', href);
  };
}

/**
 * The phone menu's contents: every page, Services and Industries as
 * expandable groups, then Book a call and Call. One component for the site
 * header's drawer and the service pages' Menu button, so the two can never
 * drift apart again (feedback 2026-12-05).
 */
export default function MobileMenuLinks({
  onNavigate,
  onClose,
}: {
  onNavigate: (e: React.MouseEvent, href: string) => void;
  onClose: () => void;
}) {
  const pathname = usePathname();
  /** Which group is expanded. */
  const [group, setGroup] = useState<string | null>(null);

  return (
    <div className="flex max-h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto px-6 py-6">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.link || pathname.startsWith(`${item.link}/`);

        if (item.menu) {
          // Collapsible group: each item with its one-line description (no previews on a phone).
          const expanded = group === item.link;
          const subs =
            item.menu === 'services'
              ? SERVICE_MENU.flatMap((g) => g.items.map((x) => ({ name: x.name, link: x.link, line: `${x.head} ${x.accent}`, group: g.heading })))
              : INDUSTRY_MENU.map((x) => ({ name: x.name, link: x.link, line: x.card, group: '' }));
          return (
            <div key={item.link} className="border-b border-white/10">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`drawer-${item.menu}`}
                onClick={() => setGroup(expanded ? null : item.link)}
                className={`flex w-full items-center justify-between py-3 text-lg ${isActive ? 'text-accent' : 'text-cream-50/85'}`}
              >
                {item.name}
                <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
              </button>
              <ul id={`drawer-${item.menu}`} hidden={!expanded} className="pb-3">
                {subs.map((sub, i) => {
                  const subActive = pathname === sub.link;
                  const newGroup = sub.group && sub.group !== subs[i - 1]?.group;
                  return (
                    <li key={sub.link}>
                      {newGroup && <p className="eyebrow px-3 pb-1 pt-2 text-mist">{sub.group}</p>}
                      <Link
                        href={sub.link}
                        onClick={(e) => onNavigate(e, sub.link)}
                        aria-current={subActive ? 'page' : undefined}
                        className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 active:bg-forest-800"
                      >
                        <span className={`text-base ${subActive ? 'text-accent' : 'text-cream-50'}`}>{sub.name}</span>
                        <span className="text-[0.8125rem] leading-snug text-mist">{sub.line}</span>
                      </Link>
                    </li>
                  );
                })}
                {item.menu === 'industries' && (
                  <li>
                    <Link href="/industries" onClick={(e) => onNavigate(e, '/industries')} className="block px-3 py-2.5 text-base text-accent">
                      All industries &rarr;
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          );
        }

        return (
          <Link
            key={item.link}
            href={item.link}
            onClick={(e) => onNavigate(e, item.link)}
            aria-current={isActive ? 'page' : undefined}
            className={`block border-b border-white/10 py-3 text-lg transition-colors ${
              isActive ? 'text-accent' : 'text-cream-50/85 hover:text-accent'
            }`}
          >
            {item.name}
          </Link>
        );
      })}

      <a
        href={SITE.calUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className="mt-4 rounded-full bg-accent px-5 py-3 text-center font-semibold text-forest-950"
      >
        Book a call &rarr;
      </a>
      <a href={SITE.phoneHref} onClick={onClose} className="rounded-full border border-white/20 px-5 py-3 text-center font-semibold text-cream-50">
        Call {SITE.phone}
      </a>
    </div>
  );
}
