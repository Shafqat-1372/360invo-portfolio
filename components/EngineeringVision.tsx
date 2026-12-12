import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import { leadership } from "@/data/leadership";

/**
 * Engineering Vision & Technical Philosophy.
 *
 * Carries the long-form biography that would overwhelm the profile card, plus
 * the stated philosophy and technical focus areas. Every word is supplied
 * verbatim by the person it describes — nothing here is paraphrased, inferred
 * or generated, and the focus tags are terms lifted from that same text.
 *
 * Renders only when a profile actually carries this content.
 */
export default function EngineeringVision() {
  const profile = leadership.find(
    (p) => p.visionParagraphs?.length || p.philosophy || p.focusAreas?.length,
  );
  if (!profile) return null;

  return (
    <section className="relative overflow-hidden border-t border-line bg-abyss py-24 lg:py-32">
      <div
        className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.16]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Eyebrow tone="muted" className="mb-5">
              Engineering Vision
            </Eyebrow>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Engineering Vision &amp; Technical Philosophy
            </h2>
          </Reveal>

          {profile.visionParagraphs && (
            <div className="mt-10 flex flex-col gap-6">
              {profile.visionParagraphs.map((paragraph, i) => (
                <Reveal key={i} delay={0.08 + i * 0.04}>
                  <p className="text-base leading-[1.8] text-ink-muted lg:text-[1.0625rem]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          )}

          {profile.philosophy && (
            <Reveal delay={0.1}>
              <figure className="mt-12 rounded-2xl border border-line-strong bg-navy-elevated p-7 lg:p-9">
                <figcaption className="font-mono-label text-[11px] text-emerald-bright">
                  Core Philosophy
                </figcaption>
                <blockquote className="font-display mt-4 text-balance text-xl font-semibold leading-[1.45] tracking-tight text-ink lg:text-2xl">
                  {profile.philosophy}
                </blockquote>
                <div className="mt-5 h-px w-12 bg-emerald-fill/50" aria-hidden="true" />
                <p className="mt-4 text-sm text-ink-faint">
                  {profile.name} · {profile.designation}
                </p>
              </figure>
            </Reveal>
          )}

          {profile.focusAreas && profile.focusAreas.length > 0 && (
            <div className="mt-12">
              <Reveal>
                <h3 className="font-mono-label text-xs text-ink-faint">
                  Technical Focus Areas
                </h3>
              </Reveal>
              <Reveal delay={0.05}>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {profile.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-line-strong bg-navy-elevated px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors duration-200 hover:border-emerald/40 hover:text-ink"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
