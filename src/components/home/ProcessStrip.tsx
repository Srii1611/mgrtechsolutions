import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import { PROCESS_STRIP } from '@/data/home';

/** Home: the client's 90 minutes as one strip, linking to the full timeline. */
export default function ProcessStrip() {
  return (
    <section className="container-page py-20 md:py-28" aria-labelledby="process-strip">
      <Reveal>
        <p className="eyebrow text-accent">{PROCESS_STRIP.eyebrow}</p>
        <h2 id="process-strip" className="h2-section text-grad-dark mt-4 max-w-3xl">
          {PROCESS_STRIP.heading}
        </h2>
      </Reveal>
      <ol className="mt-12 grid gap-3 md:grid-cols-4">
        {PROCESS_STRIP.steps.map((s, i) => (
          <Reveal as="li" key={s.label} delay={i * 0.06} className="rounded-2xl border border-forest-700 bg-forest-900 p-6">
            <p className="font-mono text-[1.5rem] font-medium tabular-nums text-accent">{s.time}</p>
            <p className="mt-2 text-cream-50/85">{s.label}</p>
          </Reveal>
        ))}
        <Reveal as="li" delay={0.18} className="flex flex-col justify-between rounded-2xl bg-accent p-6 text-forest-950">
          <p className="text-[1.5rem] font-semibold tracking-tight">{PROCESS_STRIP.finish}</p>
          <Link href={PROCESS_STRIP.link.href} className="mt-4 font-medium underline-offset-4 hover:underline">
            {PROCESS_STRIP.link.label} <span aria-hidden="true">&rarr;</span>
          </Link>
        </Reveal>
      </ol>
    </section>
  );
}
