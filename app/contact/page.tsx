import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/contact/ContactForm';
import TalkToHuman from '@/components/contact/TalkToHuman';
import { packageMessage, parseSelection } from '@/lib/package';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell me what you need: a new website, a rebuild, local SEO, ads, social or AI automation. Call and talk to the person who would build it, or book a free 15-minute call.',
  alternates: { canonical: '/contact' },
};

const LINES: { text: string; accent?: boolean }[] = [
  { text: 'Tell me what’s' },
  { text: 'going on with' },
  { text: 'your business.', accent: true },
];

/**
 * Contact (approved prototype 2026-12-03, https://claude.ai/artifact/HUz4SDPhS16hF3C8P5g9Jm):
 * masked headline → one form (service chips, giant fields, budget chips) beside
 * "Talk to a human". The site footer closes the page as everywhere else.
 */
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // From the package builder's "Send me this package": the picks start the message.
  const params = await searchParams;
  // From the footer's "Refer a business" button: start the message as a referral.
  const initialMessage =
    params.ref === '1'
      ? 'I’d like to refer a business. Their name, what they do, and how to reach them: '
      : packageMessage(parseSelection(params));
  return (
    <div className="on-dark bg-forest-950 text-cream-50">
      <section className="dot-grid pb-10 pt-24 md:pb-12 md:pt-32">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="eyebrow text-mist">
            <Link href="/" className="transition-colors hover:text-accent">
              HOME
            </Link>
            <span className="mx-2 text-forest-700" aria-hidden="true">
              /
            </span>
            <span className="text-accent">CONTACT</span>
          </nav>
          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] md:text-[clamp(3.5rem,6.4vw,5.4rem)]">
            {LINES.map((line, i) => (
              <span key={line.text} className={`contact-line${line.accent ? ' text-accent' : ''}`}>
                <span style={{ '--delay': `${i * 0.12}s` } as React.CSSProperties}>{line.text}</span>{' '}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[54ch] text-[1rem] leading-relaxed text-mist md:text-[1.125rem]">
            Pick what you need and say a little about it. You&rsquo;ll get a straight answer from the person
            who&rsquo;d do the work, by the next business day. Prefer Portuguese or Spanish? Write or call
            in whichever is easiest.
          </p>
        </div>
      </section>

      {/* Small bottom padding: on /contact the footer opens with only the social buttons. */}
      <section className="pb-6 pt-2 md:pb-8">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:gap-16">
          <div className="min-w-0">
            <ContactForm initialMessage={initialMessage} />
          </div>
          <div className="order-first lg:sticky lg:top-24 lg:order-none">
            <TalkToHuman />
          </div>
        </div>
      </section>
    </div>
  );
}
