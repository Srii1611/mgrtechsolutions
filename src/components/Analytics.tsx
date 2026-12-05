'use client';

import { useEffect } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';
import { GA_ID, clickEventFor, trackEvent } from '@/lib/analytics';

/** Loads GA4 and counts every call and email link on the site with one listener. */
export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]');
      const name = link && clickEventFor(link.getAttribute('href') ?? '');
      if (name) trackEvent(name, { page_path: window.location.pathname });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null;
}
