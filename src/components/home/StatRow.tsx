import CountUp from '@/components/industries/CountUp';
import Reveal from '@/components/motion/Reveal';

/** A counted figure, or a word that can't count (e.g. "Days"). */
export type Stat =
  | { readonly value: number; readonly prefix?: string; readonly suffix?: string; readonly label: string }
  | { readonly text: string; readonly label: string };

/**
 * Numbers first: three big figures with a one-line label each, then the one
 * sentence that is the point. Replaces a paragraph that buried its figures.
 *
 * Server Component; only CountUp is client code, and it renders the final
 * value on the server and under reduced motion, so a figure is never blank.
 * At 375px each figure sits beside its label, one per row; three columns
 * from `sm`.
 */
export default function StatRow({ stats, takeaway }: { stats: readonly Stat[]; takeaway: string }) {
  return (
    <div className="mt-6 max-w-2xl">
      <dl className="grid gap-4 sm:grid-cols-3 sm:gap-6">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.1 + i * 0.05} className="grid grid-cols-[7rem_1fr] items-center gap-x-3 border-l-2 border-accent pl-4 sm:flex sm:flex-col sm:items-start">
            {/* dt before dd for valid markup; `order` puts the figure first. */}
            <dt className="order-2 text-[0.9375rem] leading-snug text-ink-soft sm:mt-2">{s.label}</dt>
            <dd className="order-1 text-[clamp(2.25rem,5vw,3rem)] font-semibold leading-none tracking-tight tabular-nums text-forest-950">
              {'text' in s ? s.text : <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />}
            </dd>
          </Reveal>
        ))}
      </dl>
      <Reveal delay={0.25}>
        <p className="mt-6 text-[1.0625rem] font-medium leading-[1.6] text-forest-950">{takeaway}</p>
      </Reveal>
    </div>
  );
}
