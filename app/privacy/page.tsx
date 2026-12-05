import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `What ${SITE.name} collects on this website, why, and how to ask for it to be deleted.`,
  alternates: { canonical: '/privacy' },
};

/** Keep this in step with what the site actually does: forms, Cal.com booking, Vercel hosting, Google Analytics. */
const UPDATED = 'December 5, 2026';

const link = 'font-medium text-accent-ink underline';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="h3-card font-semibold text-forest-950">{title}</h2>
      <div className="mt-3 space-y-3 text-[1.0625rem] leading-[1.7] text-ink-soft">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="container-page py-16 md:py-24">
      <div className="max-w-[68ch]">
        <h1 className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-forest-950 md:text-[3.5rem]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-[0.9375rem] text-ink-soft">Last updated {UPDATED}</p>

        <Section title="What you send us">
          <p>
            If you fill in a form on this site, we receive what you type: for example your name, email, phone number,
            business, website and message. It is delivered to us by email through a service called Resend. We use it to
            reply to you and to do the work you ask about.
          </p>
          <p>If you call or email us, we receive your number or address and whatever you tell us.</p>
        </Section>

        <Section title="Booking a call">
          <p>
            Call bookings are handled by Cal.com. What you enter there goes to Cal.com and to us, and{' '}
            <a className={link} href="https://cal.com/privacy">Cal.com’s privacy policy</a> applies.
          </p>
        </Section>

        <Section title="Analytics and cookies">
          <p>
            We use Google Analytics to see how the site is used. It sets cookies and records things like the pages you
            visit, how you arrived, your device and browser, your approximate location, and actions such as tapping our
            phone number or email address, or sending a form. We do not send Google what you type into our forms.
          </p>
          <p>
            You can block cookies in your browser, or install{' '}
            <a className={link} href="https://tools.google.com/dlpage/gaoptout">Google’s opt-out add-on</a>. See also{' '}
            <a className={link} href="https://policies.google.com/technologies/partner-sites">
              how Google uses data from sites that use its services
            </a>
            .
          </p>
        </Section>

        <Section title="Hosting and security">
          <p>
            The site is hosted by Vercel, which keeps standard server logs such as IP addresses. We also use your IP
            address briefly to limit spam on our forms.
          </p>
        </Section>

        <Section title="Sharing">
          <p>We do not sell your information. The services named above process it so the site can work.</p>
        </Section>

        <Section title="Your choices">
          <p>
            To see, correct or delete what you have sent us, email{' '}
            <a className={link} href={`mailto:${SITE.email}`}>{SITE.email}</a> or call{' '}
            <a className={link} href={SITE.phoneHref}>{SITE.phone}</a>.
          </p>
          <p>
            {SITE.legalName} · {SITE.location}
          </p>
        </Section>
      </div>
    </div>
  );
}
