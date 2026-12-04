import { SITE } from '@/data/site';
import Reveal from '@/components/motion/Reveal';

/** Closing band shared by the hub and trade pages: headline, the 15-minute call, and the number. */
export default function IndClose({ heading, text }: { heading: readonly [string, string]; text: string }) {
  return (
    <section className="ind-close" aria-labelledby="ind-close-heading">
      <div className="ind-sphere" aria-hidden="true" />
      <div className="ind-sphere small" aria-hidden="true" />
      <div className="container-page ind-close-inner">
        <Reveal>
          <h2 id="ind-close-heading" className="ind-h2 ind-grad">
            {heading[0]}
            <br />
            {heading[1]}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="ind-lede">{text}</p>
        </Reveal>
        <Reveal delay={0.14} className="w-full md:w-auto">
          <a className="ind-btn ind-btn-light" href={SITE.calUrl} target="_blank" rel="noopener noreferrer">
            Book a free 15-minute call
          </a>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="ind-num-line">
            OR CALL <a href={SITE.phoneHref}>{SITE.phone}</a> · {SITE.hours.toUpperCase()}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
