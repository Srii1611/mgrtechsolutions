@AGENTS.md

# MGRTECH Solutions — Marketing Site

## Start here
Read `docs/STATUS.md` before proposing any work. It records what has shipped,
what is still open, and which decisions are already settled — including the
stale plan checkboxes that make finished work look outstanding. The spec in
`docs/superpowers/specs/` is the design authority; STATUS.md is the current
state. Keep STATUS.md updated as work lands.

## What this is
The marketing site for MGRTECH SOLUTIONS, Inc., a web development and AI
automation studio in Ashland, MA serving MetroWest Massachusetts. Audience:
non-technical owner-operators of trades and local service businesses who
skim the site on a phone. Copy and UI should read fast and plainly.

## Stack
- Next.js App Router + TypeScript
- Tailwind v4, CSS-first `@theme` in `app/globals.css` — there is no
  `tailwind.config.js`, and there must not be one
- Framer Motion + Lenis for all motion/scroll
- Deployed to Vercel

## Contact facts (use these, nowhere else)
- Phone: `774-460-1116` / `tel:+17744601116`
- Email: `sri@mgrtechsolutionsinc.com`
- Domain: `mgrtechsolutionsinc.com`
- Location, as shown publicly: "Ashland, MA · Serving MetroWest" — never the
  street address

## Hard rules
1. The string `508-306-1802` (the retired phone number) must never appear
   anywhere in `app/` or `src/`.
2. Never claim the company is one person. Sell one accountable point of
   contact and no handoffs — never company size. The company speaks as
   "we" everywhere (Srii, 2026-12-07); "I/my" is only for the customer's own
   voice (their questions, searches, form text and buttons).
3. Never publish the street address.
4. No hex color values outside `@theme` in `app/globals.css` — add a token,
   don't inline a color.
5. `prefers-reduced-motion: reduce` must disable transforms and transitions
   entirely, not just slow them down.
6. Server Components by default. `'use client'` only on leaf components that
   need interactivity/state.
7. Motion is Framer Motion + Lenis, plus GSAP/ScrollTrigger where a section
   genuinely needs scroll *pinning*. Still no three.js and no WebGL.
   - Reach for Framer Motion first. `useScroll` covers scroll-linked
     scrubbing; what it has no equivalent for is ScrollTrigger's `pin` with
     automatic spacer management. That is the only reason GSAP is here.
   - GSAP must be dynamically imported so it stays out of the critical path.
   - ScrollTrigger must be wired to Lenis (`lenis.on('scroll',
     ScrollTrigger.update)`), or pinned sections drift against smooth scroll.
   - Added for the Section 02 pinned sequence. See spec §7.
8. Mobile-first: build and check the 375px viewport first.
9. Semantic HTML with accessible names and visible focus rings. Meet WCAG AA
   contrast (4.5:1 text, 3:1 for non-text UI like focus indicators).
10. Never link a placeholder Calendly URL — either a real scheduling link or
    no link.
11. No custom cursor.
12. Never tell the reader the copy is "plain English", "simple" or "no jargon".
    It can read as assuming they struggle with English (Srii, 2026-12-07; the
    site is going multilingual). Write clearly instead and say what a thing is:
    "a short monthly report", "a clear plan".

## Enforcement
- `npm run verify:copy` mechanically enforces rules 1 and 2 (the phone
  number and solo-studio positioning) by scanning `app/` and `src/`.
- `content/` is deliberately exempt from that scan: the blog articles say
  "one person" as advice to the reader about *their* business, which is not
  a claim about MGRTECH.
- The rest of the rules above depend on whoever is editing the code having
  read them here — there is no linter for them yet.

## Authority
`docs/superpowers/specs/2026-08-25-mgrtech-site-rebuild-design.md` is the
design/spec source of truth for this rebuild. When this file and the spec
disagree, the spec wins and this file should be corrected.
