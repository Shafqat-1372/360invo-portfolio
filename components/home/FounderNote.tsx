import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { founder } from "@/data/site";
import founderPhoto from "@/public/founder.jpg";

/**
 * Compact leadership note for the homepage.
 *
 * Renders ONLY once `founder.name` is set in data/site.ts. An unnamed portrait
 * on the homepage reads as unfinished, so this stays hidden until the name is
 * confirmed — then it appears automatically with no code change.
 */
export default function FounderNote() {
  if (!founder.name) return null;

  return (
    <section className="relative border-t border-line bg-navy py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-1 ring-line-strong sm:h-28 sm:w-28">
              <Image
                src={founderPhoto}
                alt={`${founder.name}, ${founder.designation ?? "360.Invo"} — portrait`}
                placeholder="blur"
                fill
                sizes="(min-width: 640px) 112px, 96px"
                className="object-cover object-top"
              />
            </div>

            <div>
              <p className="text-balance text-base leading-relaxed text-ink lg:text-lg">
                {founder.intro}
              </p>
              <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 sm:justify-start">
                <span className="font-display text-sm font-semibold tracking-tight text-ink">
                  {founder.name}
                </span>
                {founder.designation && (
                  <span className="font-mono-label text-[11px] text-emerald-bright">
                    {founder.designation}
                  </span>
                )}
              </div>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-bright transition-colors hover:text-ink"
              >
                More about 360.Invo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
