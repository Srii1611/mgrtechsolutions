'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { getLenisInstance } from '@/lib/lenis-instance';
import MegaMenu from '@/components/ui/MegaMenu';
import { INDUSTRY_MENU, SERVICE_MENU } from '@/data/nav-menu';
import { SITE } from '@/data/site';

/**
 * MGRTECH resizable / scroll-aware navbar.
 *
 * Two things this deliberately does NOT do, because both are the known
 * failure modes of the Aceternity original:
 *
 *  1. No binary scroll threshold. There is no `scrollY > 100 ? shrunk :
 *     expanded` anywhere. Every dimension is a `useTransform` of `scrollY`
 *     over a continuous [0, 150] range, so the bar contracts in proportion to
 *     where the page actually is — scroll half of it and you get half the
 *     shrink. A state flip plus a CSS transition can only ease a jump it has
 *     already made; this never jumps.
 *
 *  2. No white-rectangle artifact. The original bakes a light-mode "floating
 *     card" box-shadow into the shrunk state whose last layer is
 *     `0 1px 0 rgba(255,255,255,0.1) inset` — a 1px white highlight along the
 *     top edge, which on a dark bar reads as a stray white border. It is not
 *     reproduced here in any form. The shrunk treatment is `shadow-lg
 *     shadow-black/40` plus a `border-white/12` hairline, and the border and
 *     background fade in over the same scroll range rather than appearing at
 *     a threshold.
 */

type NavItem = {
  name: string;
  link: string;
  /**
   * The label has no page of its own: clicking it only opens the menu.
   * `link` is still used as the key and to mark the item active on any page
   * under that path.
   */
  menuOnly?: boolean;
  /** Mega-menu shown under this label (content in src/data/nav-menu.ts). */
  menu?: 'services' | 'industries';
};

const NAV_ITEMS: NavItem[] = [
  { name: 'Home', link: '/' },
  { name: 'Services', link: '/services', menuOnly: true, menu: 'services' },
  { name: 'Industries', link: '/industries', menu: 'industries' },
  { name: 'Pricing', link: '/pricing' },
  { name: 'Blog', link: '/blog' },
  { name: 'About', link: '/about' },
  { name: 'FAQ', link: '/faq' },
  { name: 'Contact', link: '/contact' },
];

/** Grace period before a hover-opened menu closes, so a pointer that
 *  slips off the edge for a moment does not snap it shut. */
const CLOSE_DELAY = 160;

/*
  Header look (2026-12-04, approved on the About prototype): official logo
  lockup, the links inside one glass pill where a highlight slides to the
  link under the pointer and the current page carries a green dot, and a
  separate green "Book a call" pill. The phone number stays in the mobile
  drawer, where a tap-to-call matters most.
*/

/** Scroll distance the contraction is mapped across. */
const RANGE = 150;

/** Spring applied on top of each mapped value. Smooths wheel and trackpad
 *  jitter without decoupling the bar from the scroll position. */
const SPRING = { stiffness: 190, damping: 30, restDelta: 0.001 } as const;

export default function NavbarMgrtech() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  /** Which mega-menu is open, by nav link. Hover opens it on desktop;
   *  click/Enter on the trigger keeps it reachable from the keyboard. */
  const [menuOpen, setMenuOpenState] = useState<string | null>(null);
  /** Keyboard opened the menu: focus its first item. */
  const [menuFocus, setMenuFocus] = useState(false);
  /** Which phone-drawer group is expanded. */
  const [drawerGroup, setDrawerGroup] = useState<string | null>(null);
  /** Hover opened the menu and no click has landed since. The first click
   *  after a hover-open keeps it open (the pointer reached the label first,
   *  so that click should not undo the hover); the next one closes it. */
  const openedByHover = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const setMenuOpen = (link: string | null, focus = false) => {
    cancelClose();
    openedByHover.current = false;
    setMenuFocus(Boolean(link) && focus);
    setMenuOpenState(link);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setHovered(null);
      setMenuOpenState(null);
    }, CLOSE_DELAY);
  };
  const toggleMenu = (link: string) => {
    const keepOpen = menuOpen === link && openedByHover.current;
    setMenuOpen(menuOpen === link && !keepOpen ? null : link);
  };
  const triggerKeys = (link: string) => (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setMenuOpen(link, true);
    } else if (e.key === 'Escape' && menuOpen === link) {
      setMenuOpen(null);
    }
  };

  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  /**
   * Every nav link (top-level and mega-menu sub-item) runs through this.
   * Next's `<Link>` is a no-op when the href resolves to the exact current
   * URL, which is why clicking "Services" while already on `/services` used
   * to do nothing. When the target is the current page, this takes over:
   * scroll to the hash target if there is one, otherwise straight to the
   * top. A genuine route change is left alone — `SmoothScroll`'s
   * pathname-change effect lands it in the right place once the new page
   * mounts.
   */
  const handleNavClick = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    setMenuOpen(null);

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

  // ── Scroll-linked geometry ────────────────────────────────────────────
  // Each of these maps scrollY continuously. `useSpring` then eases the
  // result in both directions, so scrolling back up unwinds as smoothly as
  // scrolling down.
  const paddingInlineRaw = useTransform(scrollY, [0, RANGE], ['2rem', '1rem']);
  const paddingBlockRaw = useTransform(scrollY, [0, RANGE], ['1.5rem', '0.75rem']);

  /*
    The bar stays FULL WIDTH and square-cornered at every scroll position.

    It was briefly a floating pill — max-width 85%, border-radius 9999px — and
    that cannot work on this layout for two compounding reasons:

      1. `body` is cream-50, and the <header> band itself is transparent, so
         the 15% gutters either side of a contracted pill show cream.
      2. The hero is `min-h-[calc(100dvh-5rem)]`, sized to start BELOW a solid
         5rem band rather than run underneath it. So the pill never floats
         over hero art; it floats over a cream strip with the dark hero below.

    Height, padding, translucency and the bottom hairline still animate, so
    the bar still contracts continuously with scroll — it just does not
    detach from the viewport edges.
  */

  /*
    Background and outline are on SEPARATE ranges, and this is the reason:
    `body` is cream-50, so every route except the homepage hero is light at
    the top of the page. A bar that starts fully transparent puts white and
    neutral-300 link text straight onto cream and it disappears.

    So the background is opaque at rest and only thins to 0.8 once contracted
    — enough for the backdrop blur to read, never enough to lose the text.
    Over the homepage's dark hero a dark bar on a dark hero is seamless, so
    nothing is given up there.

    The outline — hairline plus shadow — is what actually fades in from
    nothing, because that belongs to the floating-pill state alone.
  */
  const bgOpacityRaw = useTransform(scrollY, [0, RANGE], [1, 0.8]);
  const outlineRaw = useTransform(scrollY, [0, RANGE], [0, 1]);

  // Springs only apply to the numeric channel. The string-valued transforms
  // (rem / % / px) are interpolated by useTransform itself, which already
  // produces a continuous value — springing a unit string is not supported.
  const bgOpacity = useSpring(bgOpacityRaw, SPRING);
  const outlineOpacity = useSpring(outlineRaw, SPRING);

  /*
    prefers-reduced-motion (hard rule 5): no scroll-linked interpolation and
    no spring physics at all. The bar renders in its shrunk state statically
    and relies on a plain CSS transition, so nothing is driven by scroll
    position.
  */
  const motionStyle = reduce
    ? undefined
    : {
        paddingInline: paddingInlineRaw,
        paddingBlock: paddingBlockRaw,
      };

  return (
    <header data-site-header className="sticky top-0 z-50 flex w-full justify-center">
      <motion.div
        style={motionStyle}
        className={
          reduce
            ? 'relative w-full px-4 py-3 transition-colors duration-200'
            : 'relative w-full'
        }
      >
        {/*
          Background, border and shadow live on their own layer so their
          opacity can animate without fading the logo and links with it.
          Fully transparent at the top of the page; bg-black/80 with a blur,
          a white/10 hairline and shadow-black/40 once contracted.

          Explicitly NOT the Aceternity shadow — no white inset highlight.
        */}
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { opacity: bgOpacity }}
          className="site-header-bg absolute inset-0 backdrop-blur-md"
        />

        {/*
          A BOTTOM HAIRLINE plus the drop shadow — not a box border. The bar is
          full-bleed, so `border` on all four sides draws a visible line down
          each viewport edge. Still deliberately NOT the Aceternity shadow:
          no `rgba(255,255,255,0.1)` inset anywhere.
        */}
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { opacity: outlineOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/10 shadow-lg shadow-black/40"
        />

        {/* Three columns: logo left, links centred, CTA right. */}
        <div className="relative flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="MGRTECH Solutions, home"
          >
            {/* Official compact mark from the logo kit, then the wordmark
                (Geist Mono, as the kit specifies) with the tagline under it. */}
            <Image
              src="/brand/mgrtech-mark-compact-on-dark.svg"
              alt=""
              aria-hidden="true"
              width={44}
              height={44}
              priority
              unoptimized
              className="h-10 w-10 md:h-11 md:w-11"
            />
            <span aria-hidden="true" className="flex flex-col leading-none">
              <span className="font-mono text-[0.8125rem] font-medium uppercase tracking-[0.24em] text-cream-50 md:text-sm">
                MGRTECH Solutions
              </span>
              <span className="mt-1.5 text-[0.9375rem] font-semibold tracking-[-0.01em] text-cream-50 md:text-base">
                Found. Booked. Paid.
              </span>
            </span>
          </Link>

          {/* Desktop nav: every link inside one glass pill. */}
          <nav
            aria-label="Primary"
            className="relative hidden items-center gap-0.5 rounded-full border border-white/12 bg-ink-950/85 p-1.5 shadow-lg shadow-black/40 backdrop-blur-md min-[1100px]:flex"
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.link || pathname.startsWith(`${item.link}/`);
              // The highlight follows the pointer when there is one, and
              // falls back to the current route when there is not.
              const isMarked = hovered ? hovered === item.link : isActive;

              // 1100–1279px: eight links plus "Book a call" only fit if Home (the logo already
              // links home) steps out and the links tighten a little (added with Pricing, 2026-12-04).
              const linkClass = `relative isolate ${item.link === '/' ? 'hidden xl:inline-flex' : 'inline-flex'} items-center gap-2 rounded-full px-3 py-2 text-[0.9375rem] transition-colors xl:px-3.5 ${
                isMarked || isActive ? 'text-cream-50' : 'text-cream-50/75 hover:text-cream-50'
              }`;

              /*
                ONE highlight shared across every link: `layoutId` makes it
                slide from the previous link to the new one instead of
                cross-fading. It sits behind the label (-z-10 inside an
                isolated link).
              */
              const underline = isMarked && (
                <motion.span
                  layoutId="nav-underline"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-full bg-cream-50/10"
                  transition={
                    reduce ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }
                  }
                />
              );

              // The current page carries a small glowing dot, whatever is hovered.
              const dot = isActive && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]"
                />
              );

              // Items with a mega-menu render the label as a real link (so
              // clicking "Services" still goes to the full page) plus a
              // separate chevron that toggles the panel of sub-sections.
              // Hovering the whole group opens the panel too, for a mouse.
              if (item.menu) {
                const isMenuOpen = menuOpen === item.link;
                return (
                  <div
                    key={item.link}
                    onMouseEnter={() => {
                      setHovered(item.link);
                      if (menuOpen !== item.link) {
                        setMenuOpen(item.link);
                        openedByHover.current = true;
                      } else {
                        cancelClose();
                      }
                    }}
                  >
                    {item.menuOnly ? (
                      // No page behind this label: the whole thing is one
                      // button that opens and closes the dropdown.
                      <button
                        type="button"
                        ref={(el) => {
                          triggers.current[item.link] = el;
                        }}
                        aria-expanded={isMenuOpen}
                        aria-haspopup="true"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => toggleMenu(item.link)}
                        onKeyDown={triggerKeys(item.link)}
                        className={`${linkClass} gap-1.5`}
                      >
                        {dot}
                        <span className="relative">{item.name}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-transform ${
                            isMenuOpen ? 'rotate-180' : ''
                          }`}
                        />
                        {underline}
                      </button>
                    ) : (
                      <span className="inline-flex items-center">
                        <Link
                          href={item.link}
                          onClick={(e) => handleNavClick(e, item.link)}
                          aria-current={isActive ? 'page' : undefined}
                          className={linkClass}
                        >
                          {dot}
                          <span className="relative">{item.name}</span>
                          {underline}
                        </Link>
                        <button
                          type="button"
                          ref={(el) => {
                            triggers.current[item.link] = el;
                          }}
                          aria-expanded={isMenuOpen}
                          aria-haspopup="true"
                          aria-label={`${item.name} menu`}
                          onClick={() => toggleMenu(item.link)}
                          onKeyDown={triggerKeys(item.link)}
                          className="rounded-full py-2 pl-0.5 pr-2.5 text-cream-50/75 transition-colors hover:text-cream-50"
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 transition-transform ${
                              isMenuOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </span>
                    )}

                    <AnimatePresence>
                      {isMenuOpen && (
                        <motion.div
                          initial={reduce ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                          transition={reduce ? { duration: 0 } : { duration: 0.18 }}
                          className="absolute inset-x-0 top-full"
                        >
                          <MegaMenu
                            kind={item.menu}
                            pathname={pathname}
                            reduce={Boolean(reduce)}
                            focusFirst={menuFocus}
                            onNavigate={handleNavClick}
                            onEscape={() => {
                              setMenuOpen(null);
                              triggers.current[item.link]?.focus();
                            }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.link}
                  href={item.link}
                  onClick={(e) => handleNavClick(e, item.link)}
                  aria-current={isActive ? 'page' : undefined}
                  onMouseEnter={() => {
                    setHovered(item.link);
                    setMenuOpen(null);
                  }}
                  className={linkClass}
                >
                  {dot}
                  <span className="relative">{item.name}</span>
                  {underline}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={SITE.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-accent px-5 py-3 text-[0.9375rem] font-semibold text-forest-950 transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 min-[1100px]:inline-flex"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forest-950" />
              Book a call <span aria-hidden="true">&rarr;</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-ink-950/85 text-cream-50 min-[1100px]:hidden"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/*
        Absolutely positioned rather than in flow: the header is sticky, so a
        drawer in flow would push the page down as it opened.
      */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Primary"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={
              reduce ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-x-0 top-full overflow-hidden border-t border-white/12 bg-ink-950/95 backdrop-blur-md min-[1100px]:hidden"
          >
            <div className="flex max-h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto px-6 py-6">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.link || pathname.startsWith(`${item.link}/`);

                if (item.menu) {
                  // Collapsible group: each item with its one-line description
                  // (no previews on a phone).
                  const expanded = drawerGroup === item.link;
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
                        onClick={() => setDrawerGroup(expanded ? null : item.link)}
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
                                onClick={(e) => handleNavClick(e, sub.link)}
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
                            <Link
                              href="/industries"
                              onClick={(e) => handleNavClick(e, '/industries')}
                              className="block px-3 py-2.5 text-base text-accent"
                            >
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
                    onClick={(e) => handleNavClick(e, item.link)}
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
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-accent px-5 py-3 text-center font-semibold text-forest-950"
              >
                Book a call &rarr;
              </a>
              <a
                href={SITE.phoneHref}
                onClick={() => setOpen(false)}
                className="rounded-full border border-white/20 px-5 py-3 text-center font-semibold text-cream-50"
              >
                Call {SITE.phone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
