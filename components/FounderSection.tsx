import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import CornerBrackets from "@/components/CornerBrackets";
import { founder } from "@/data/site";
import founderPhoto from "@/public/founder.jpg";

/**
 * Leadership portrait + introduction.
 *
 * `founder.name` and `founder.designation` are null until confirmed, and this
 * component renders neither when they are. Nothing unverified about a real
 * person is published; filling them in at data/site.ts makes them appear.
 *
 * The photo is statically imported so Next supplies intrinsic dimensions and a
 * generated blur placeholder — no layout shift while it loads.
 */
export default function FounderSection() {
  const alt = founder.name
    ? `${founder.name}, ${founder.designation ?? "360.Invo"} — portrait`
    : founder.photoAlt;

  return (
    <section className="relative overflow-hidden border-t border-line bg-abyss py-24 lg:py-32">
      <div
        className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.18]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/4 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/8 blur-[150px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
          {/* Portrait */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[340px] lg:mx-0 lg:max-w-[400px]">
              <div className="relative rounded-xl border border-line-strong bg-navy-elevated p-3">
                <CornerBrackets />
                <div className="clip-corner relative overflow-hidden rounded-lg bg-navy-soft">
                  <Image
                    src={founderPhoto}
                    alt={alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 340px, 80vw"
                    className="h-auto w-full object-cover"
                    priority={false}
                  />
                  {/* Unifies the portrait with the site's dark palette without
                      altering the subject's appearance. */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss/35 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Reveal>
              <Eyebrow tone="muted" className="mb-5">
                Leadership
              </Eyebrow>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                Leadership Behind 360<span className="text-emerald-bright">.</span>Invo
              </h2>
            </Reveal>

            {(founder.name || founder.designation) && (
              <Reveal delay={0.08}>
                <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {founder.name && (
                    <span className="font-display text-xl font-semibold tracking-tight text-ink">
                      {founder.name}
                    </span>
                  )}
                  {founder.designation && (
                    <span className="font-mono-label text-xs text-emerald-bright">
                      {founder.designation}
                    </span>
                  )}
                </div>
              </Reveal>
            )}

            <Reveal delay={0.1}>
              <p className="mt-6 text-balance text-base leading-relaxed text-ink-muted lg:text-lg">
                {founder.intro}
              </p>
            </Reveal>

            {founder.portfolioUrl && (
              <Reveal delay={0.12}>
                <a
                  href={founder.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-emerald-bright"
                >
                  Personal portfolio
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Reveal>
            )}

            <Reveal delay={0.15}>
              <div className="mt-8 h-px w-16 bg-emerald/40" aria-hidden="true" />
              <p className="font-mono-label mt-6 text-xs text-ink-muted">
                Sense. Connect. Understand.{" "}
                <span className="text-emerald-bright">Respond.</span>
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
