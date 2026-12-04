import { MonitorSmartphone, MapPin, Megaphone, PhoneCall, Camera } from 'lucide-react';
import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import StageBeam from '@/components/motion/StageBeam';
import StageSegment, { StagePhone, type StageScreen } from '@/components/home/StageSegment';
import { STAGES } from '@/data/home';

const ICONS = { MonitorSmartphone, MapPin, Megaphone, PhoneCall, Camera } as const;

/**
 * SECTION 02 — What we build, in order (light).
 *
 * A Server Component. The stage headings stick with plain CSS `position:
 * sticky`, so the only client code in the whole section is the progress beam.
 * That matters here more than anywhere else on the page: this section carries
 * the most copy, and it all has to arrive in the server HTML.
 *
 * Below `lg` the sticky behaviour and the two-column rail both collapse to a
 * plain stacked list — the sticky-scroll pattern is where this design would
 * most likely stutter on a mid-range phone, so it simply does not run there.
 */
export default function Stages() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-cream-50 py-14 md:py-20"
      aria-labelledby="stages-heading"
    >
      <div className="container-page">
        <Reveal>
          <p className="eyebrow text-accent-ink">{STAGES.eyebrow}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            id="stages-heading"
            className="h2-section mt-6 max-w-4xl text-forest-950"
          >
            {STAGES.headline}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="lede mt-8 max-w-3xl text-ink-soft">{STAGES.intro}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-5 max-w-3xl text-[1.0625rem] leading-[1.7] text-ink-soft">
            {STAGES.introSecondary}
          </p>
        </Reveal>
      </div>

      <StageBeamGroup />
    </section>
  );
}

function StageBeamGroup() {
  const [site, seo, ads, followUp, social] = STAGES.stages;

  return (
    <div className="mt-12">
      {/*
        `container-page` is applied to the stage groups rather than to the
        whole beam, so the hinge band is full-bleed simply by being outside a
        container. The previous version escaped with `left-1/2 w-screen
        -translate-x-1/2`, but 100vw includes the vertical scrollbar, which
        forced a horizontal scrollbar on every page view.
      */}
      <StageBeam>
        {/*
          TWO PINNED SEGMENTS, not one. The hinge band sits between stages 03
          and 04 and that placement is deliberate, so the phone has to release
          there. Segment A covers the three services that bring people in
          (website, SEO, ads); segment B covers the two that keep them
          (automation, content).
        */}
        <StageSegment segment="a">
          <Stage stage={site} screen="site" />
          <Stage stage={seo} screen="found" />
          <Stage stage={ads} screen="ads" />
        </StageSegment>

        <Hinge />

        <StageSegment segment="b">
          <Stage stage={followUp} emphasis screen="followup" />
          <Stage stage={social} screen="social" />
        </StageSegment>
      </StageBeam>

      <div className="container-page">
      </div>
    </div>
  );
}

function Stage({
  stage,
  emphasis = false,
  screen,
}: {
  stage: (typeof STAGES.stages)[number];
  emphasis?: boolean;
  /** Mobile-only inline phone, scrubbed by scroll. */
  screen: StageScreen;
}) {
  const Icon = ICONS[stage.icon];

  return (
    <article className="relative grid gap-6 pb-16 lg:grid-cols-[88px_1fr] lg:gap-10">
      {/*
        Left rail — the node marker and the ghosted numeral.

        The column is 88px and the numeral is 3.75rem with `tabular-nums`, so
        two digits measure ~66px and sit INSIDE the track. At 4.5rem in a 64px
        column they overflowed by ~16px into the gutter, which is the kind of
        near-miss that becomes a visible overlap under a fallback font.

        Sticky on desktop only, and bounded by this <article>, so a stage's
        numeral can never travel into the next stage's copy.
      */}
      <div className="lg:sticky lg:top-40 lg:self-start">
        <span
          aria-hidden="true"
          className="stage-dot relative z-10 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-cream-50 lg:h-[22px] lg:w-[22px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cream-50" />
        </span>

        <span
          aria-hidden="true"
          className="mt-4 hidden text-[3.75rem] font-semibold leading-none tracking-tight tabular-nums text-cream-300 lg:block"
        >
          {stage.index}
        </span>
      </div>

      <div className="pl-8 lg:pl-0">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-accent-ink">
            <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="lg:hidden">{stage.index} · </span>
            {stage.label}
          </p>
        </Reveal>

        {/* Mobile only. On desktop the phone lives in the sticky Segment
            column instead, so it is never rendered twice at one breakpoint. */}
        <Reveal className="mt-8 lg:hidden">
          <StagePhone screen={screen} />
        </Reveal>

        <Reveal delay={0.05}>
          <h3 className="h3-card mt-4 max-w-2xl font-medium text-forest-950">
            {stage.headline}
          </h3>
        </Reveal>

        {/* Home keeps one paragraph: the one carrying the sourced figures
            when the stage cites any, so the source line below still matches.
            The build list and cost line live on each service page
            (home trim, 2026-12-04). */}
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-[1.7] text-ink-soft">
            {(stage.sources.length > 0 && stage.body.find((p) => /\d/.test(p))) || stage.body[0]}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <Link
            href={stage.href}
            className={`mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-medium transition-transform hover:-translate-y-0.5 motion-reduce:transition-none ${
              emphasis ? 'bg-forest-950 text-cream-50' : 'border border-forest-950/20 text-forest-950 hover:border-accent-ink'
            }`}
          >
            {stage.linkLabel} <span aria-hidden="true">&rarr;</span>
          </Link>
        </Reveal>

        {/* Attribution. This section leans on specific figures as hard as the
            FAQ does, so it shows its work the same way — see OBJECTIONS.
            Stages that cite no figures have nothing to attribute. */}
        {stage.sources.length > 0 && (
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-2xl border-t border-cream-300 pt-3 text-[0.75rem] leading-relaxed text-ink-soft">
              <span className="font-semibold text-accent-ink">Source: </span>
              {stage.sources.join(' · ')}
            </p>
          </Reveal>
        )}
      </div>
    </article>
  );
}

/**
 * The hinge. Sits between stages 03 and 04 — that placement is the point, so
 * it must not move. Full-bleed by construction: it lives outside the
 * `container-page` wrappers rather than escaping one with a viewport hack.
 */
function Hinge() {
  return (
    <div className="hinge-rise relative z-10 mb-16 bg-accent py-14 md:py-16">
      <p className="container-page text-center text-[clamp(1.75rem,4.2vw,3rem)] font-medium leading-[1.15] text-forest-950">
        {STAGES.hinge.line1}
        <br />
        {STAGES.hinge.line2}
      </p>
    </div>
  );
}
