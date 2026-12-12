import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import LeadershipCard from "@/components/LeadershipCard";
import { leadership } from "@/data/leadership";
import { cn } from "@/lib/utils";

/**
 * Leadership section.
 *
 * Renders only verified profiles from data/leadership.ts — no placeholder
 * executives are ever generated to fill the grid. The layout adapts to however
 * many real profiles exist:
 *
 *   1 profile    -> one centred executive panel (portrait beside the text)
 *   2-3 profiles -> two columns
 *   4+ profiles  -> four columns on desktop, two on tablet, one on mobile
 *
 * In every form the portrait precedes the text in DOM order, so mobile stacks
 * portrait-above-name without an ordering hack.
 */
export default function LeadershipSection() {
  if (leadership.length === 0) return null;

  const count = leadership.length;
  const single = count === 1;

  return (
    <section className="relative overflow-hidden border-t border-line bg-navy py-24 lg:py-32">
      <div
        className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.14]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-fill/7 blur-[150px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow tone="muted" className="mb-5">
              Leadership
            </Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              The People Behind 360<span className="text-emerald-bright">Invo</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-ink-muted lg:text-lg">
              Leadership driven by technology, purposeful engineering and a commitment to
              building meaningful digital solutions.
            </p>
          </Reveal>
        </div>

        <div
          className={cn(
            "mt-14 lg:mt-16",
            single
              ? "mx-auto max-w-4xl"
              : count <= 3
                ? "mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2"
                : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4",
          )}
        >
          {leadership.map((profile, i) => (
            <Reveal key={profile.id} delay={single ? 0 : (i % 4) * 0.07}>
              <LeadershipCard profile={profile} layout={single ? "wide" : "stacked"} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
