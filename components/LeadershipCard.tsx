import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LeadershipProfile } from "@/data/leadership";

/**
 * Executive profile card.
 *
 * `layout="wide"` places the portrait beside the text and is used when a single
 * profile exists, so one card reads as a composed executive panel rather than a
 * lone narrow column. `layout="stacked"` is the grid form used from two
 * profiles up, giving every card an identical portrait ratio and height.
 *
 * Portrait treatment: the source is 1000x1286 (0.778) against a 4:5 frame
 * (0.800), so `object-cover` trims 2.8% — taken off the lower edge via
 * `object-top`, never the face. No filters; the photograph is unaltered.
 */
export default function LeadershipCard({
  profile,
  layout = "stacked",
}: {
  profile: LeadershipProfile;
  layout?: "stacked" | "wide";
}) {
  const wide = layout === "wide";

  return (
    <article
      className={cn(
        "card-interactive group flex h-full overflow-hidden rounded-2xl border border-line-strong bg-navy-elevated",
        wide ? "flex-col sm:flex-row" : "flex-col",
      )}
    >
      {/* Hairline that warms on hover — the restrained interaction used on
          cards elsewhere on the site. */}
      <span className="card-edge z-10" aria-hidden="true" />

      {profile.photo && (
        <div
          className={cn(
            // The hairline gives the clean separation between photograph and
            // information, and stops the light studio backdrop hard-edging
            // against the card surface.
            "media-zoom relative shrink-0 overflow-hidden bg-navy-soft",
            wide
              // Stacked on mobile at a fixed 4:5; from `sm` the column stretches
              // to the card height so the portrait and the text end flush and no
              // gap opens beneath the image.
              ? "aspect-[4/5] border-b border-line-strong sm:aspect-auto sm:w-[280px] sm:self-stretch sm:border-b-0 sm:border-r lg:w-[320px]"
              : "aspect-[4/5] w-full border-b border-line-strong",
          )}
        >
          <Image
            src={profile.photo}
            alt={profile.photoAlt ?? profile.name}
            placeholder="blur"
            fill
            sizes={
              wide
                ? "(min-width: 1024px) 300px, (min-width: 640px) 260px, 100vw"
                : "(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
            }
            className="object-cover object-top"
          />
          {/* Eases the studio backdrop into the card surface. Confined to the
              lower edge; the subject is untouched. */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-navy-elevated/70 to-transparent"
            aria-hidden="true"
          />
        </div>
      )}

      <div className={cn("flex flex-1 flex-col p-6", wide ? "sm:p-8 lg:p-9" : "lg:p-7")}>
        <h3
          className={cn(
            "font-display font-semibold tracking-tight text-ink",
            wide ? "text-xl lg:text-2xl" : "text-lg",
          )}
        >
          {profile.name}
        </h3>

        <p className="font-mono-label mt-2 text-[11px] text-emerald-bright">
          {profile.designation}
        </p>

        <div className="mt-4 h-px w-10 bg-emerald-fill/40" aria-hidden="true" />

        <p
          className={cn(
            "mt-4 leading-relaxed text-ink-muted",
            wide ? "text-base lg:text-[1.0625rem]" : "text-sm",
          )}
        >
          {profile.bio}
        </p>

        {profile.quote && (
          <blockquote className="mt-5 border-l-2 border-emerald/50 pl-4 text-sm italic leading-relaxed text-ink-muted">
            {profile.quote}
          </blockquote>
        )}

        {profile.portfolioUrl && (
          <a
            href={profile.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-ink-muted transition-colors hover:text-emerald-bright"
          >
            Personal portfolio
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
