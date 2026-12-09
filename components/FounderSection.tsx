import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import CornerBrackets from "@/components/CornerBrackets";
import { founder } from "@/data/site";
import founderPhoto from "@/public/founder.jpg";

/**
 * Executive leadership profile.
 *
 * `founder.name` / `founder.designation` render only when set in data/site.ts.
 * No employment history, qualifications or achievements are published here —
 * only the details confirmed by the site owner. A test enforces this.
 *
 * Layout: portrait first in DOM order, so mobile stacks portrait-above-text
 * without any ordering hacks; two balanced columns from `lg` up.
 * The photo is statically imported for intrinsic sizing (no CLS) and an
 * automatic blur placeholder, and is never cropped — the frame follows the
 * image's own 1000x1286 (~4:5) ratio.
 */
export default function FounderSection() {
  const alt = founder.name
    ? `${founder.name}, ${founder.designation ?? "360.Invo"} — portrait`
    : founder.photoAlt;

  return (
    <section className="relative overflow-hidden border-t border-line bg-navy py-24 lg:py-32">
      <div
        className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.14]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[22%] top-1/2 h-[460px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/7 blur-[150px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-16">
          {/* Portrait — first in DOM so mobile stacks it above the text. */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:mx-0 lg:max-w-none">
              <div className="relative rounded-xl border border-line-strong bg-navy-elevated p-3">
                <CornerBrackets />
                <div className="relative overflow-hidden rounded-lg">
                  <Image
                    src={founderPhoto}
                    alt={alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 360px, 80vw"
                    className="h-auto w-full"
                  />
                  {/*
                    Eases the portrait's light studio backdrop into the dark
                    surface so it does not read as a bright rectangle pasted on.
                    Purely an edge treatment: it is confined to the lower
                    quarter and the outer ring, and does not alter the face
                    or change the subject's appearance.
                  */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-navy/55 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-abyss/25"
                    aria-hidden="true"
                  />
                </div>
              </div>
              {/* Thin accent rule anchoring the frame to the brand. */}
              <div
                className="absolute -bottom-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-emerald/60 to-transparent"
                aria-hidden="true"
              />
            </div>
          </Reveal>

          {/* Profile */}
          <div className="max-w-xl lg:max-w-none">
            <Reveal>
              <Eyebrow tone="muted" className="mb-6">
                Leadership
              </Eyebrow>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="font-display text-balance text-[2rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-[2.4rem] lg:text-[2.75rem]">
                Leadership Behind 360<span className="text-emerald-bright">.</span>Invo
              </h2>
            </Reveal>

            {(founder.name || founder.designation) && (
              <Reveal delay={0.08}>
                <div className="mt-7 border-l-2 border-emerald/60 pl-5">
                  {founder.name && (
                    <p className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {founder.name}
                    </p>
                  )}
                  {founder.designation && (
                    <p className="font-mono-label mt-1.5 text-[11px] text-emerald-bright">
                      {founder.designation}
                      <span className="text-ink-faint"> · 360.Invo</span>
                    </p>
                  )}
                </div>
              </Reveal>
            )}

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-prose text-[1.0625rem] leading-[1.75] text-ink-muted lg:text-lg">
                {founder.intro}
              </p>
            </Reveal>

            {founder.portfolioUrl && (
              <Reveal delay={0.16}>
                <a
                  href={founder.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-emerald-bright"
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
          </div>
        </div>
      </Container>
    </section>
  );
}
