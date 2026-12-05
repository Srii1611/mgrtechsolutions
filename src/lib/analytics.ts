import { sendGAEvent } from '@next/third-parties/google';

/** GA4 Measurement ID. Set in Vercel for Production only, so previews and local runs stay out of the reports. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export type AnalyticsEvent = 'phone_click' | 'email_click' | 'generate_lead';

export function clickEventFor(href: string): AnalyticsEvent | null {
  if (href.startsWith('tel:')) return 'phone_click';
  if (href.startsWith('mailto:')) return 'email_click';
  return null;
}

/** Sends only the event name and non-personal labels. Never pass anything a visitor typed. */
export function trackEvent(name: AnalyticsEvent, params: Record<string, string> = {}) {
  if (GA_ID) sendGAEvent('event', name, params);
}
