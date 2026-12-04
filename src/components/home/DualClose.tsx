import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import ReviewForm from '@/components/contact/ReviewForm';
import { DUAL_CLOSE } from '@/data/home';
import { SITE } from '@/data/site';

/** SECTION 13 — dual close: call panel + real review-request form (dark). */
export default function DualClose() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-forest-800 py-14 md:py-20">
      <div className="container-page">
        <p className="eyebrow text-accent">{DUAL_CLOSE.eyebrow}</p>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex h-full flex-col justify-center">
              <h2 className="h2-section text-grad-dark">{DUAL_CLOSE.callHeading}</h2>
              <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-mist">{DUAL_CLOSE.callBody}</p>

              <div className="mt-6 flex flex-col gap-2">
                <a
                  href={SITE.phoneHref}
                  className="h3-card font-medium text-accent underline decoration-2 underline-offset-4 hover:text-accent-strong"
                >
                  {SITE.phone}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-mist underline decoration-2 underline-offset-4 hover:text-accent"
                >
                  {SITE.email}
                </a>
                <Link href="/faq" className="mt-2 text-cream-50/85 underline-offset-4 hover:text-accent hover:underline">
                  Have a question first? Read the FAQ <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="on-light rounded-2xl bg-cream-50 p-6 shadow-lg md:p-8">
              <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-forest-950">{DUAL_CLOSE.reviewHeading}</h2>
              <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">{DUAL_CLOSE.reviewBody}</p>

              <div className="mt-5">
                <ReviewForm showHeader={false} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
