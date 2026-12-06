'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CTA, SITE } from '@/data/site';
import FooterPhone from '@/components/layout/FooterPhone';

/**
 * Pages where the footer shows the social buttons only, without the big
 * number: /contact already shows it in its own content, and /about was
 * and /faq were approved without a phone number anywhere (2026-12-04).
 */
const NO_CALL_BLOCK = ['/contact', '/about', '/faq'];

/**
 * The footer's call block: tagline, the big number, hours, email and the
 * free-review button, with the social buttons under it. On /contact the
 * "Talk to a human" card already says all of that, so only the social
 * buttons stay. `socials` is passed in so it stays server-rendered.
 */
export default function FooterCall({ socials }: { socials: ReactNode }) {
  const pathname = usePathname();

  if (NO_CALL_BLOCK.includes(pathname)) {
    // Pull the row up into the footer's top padding, which is sized for the big number.
    return <div className="footer-call -mt-6 md:-mt-12">{socials}</div>;
  }

  return (
    <div className="footer-call">
      <p className="text-[1rem] text-cream-50 md:text-[1.125rem]">One call. One point of contact. No handoffs.</p>
      <FooterPhone phone={SITE.phone} href={SITE.phoneHref} label={`Call ${SITE.name} at ${SITE.phone}`} />
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-[1rem]">
        <span className="text-cream-50">Call {SITE.hours}</span>
        <a href={`mailto:${SITE.email}`} className="text-cream-50 underline underline-offset-4 transition-colors hover:text-accent">
          {SITE.email}
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-forest-950 transition-transform hover:-translate-y-0.5"
        >
          {CTA.review} <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
      <div className="mt-6">{socials}</div>
    </div>
  );
}
