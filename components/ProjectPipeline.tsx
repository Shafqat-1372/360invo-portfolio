import type { ProjectStage } from "@/data/projects";

/**
 * Signal-flow diagram for a project's technical pipeline.
 *
 * Drawn from the project's own stage data rather than an image, so it is
 * accurate, weightless, readable in both themes, and legible to screen
 * readers — an ordered list is the honest semantic for a sequence of stages.
 *
 * Deliberately not a photograph or a rendering: nothing here implies hardware
 * that has not been built.
 */
export default function ProjectPipeline({ stages }: { stages: ProjectStage[] }) {
  return (
    <ol className="relative flex flex-col">
      {stages.map((stage, i) => {
        const last = i === stages.length - 1;
        return (
          <li key={stage.label} className="relative flex gap-5">
            <div className="flex flex-col items-center" aria-hidden="true">
              <span className="font-mono-label flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald/50 bg-navy text-[11px] text-emerald-bright">
                {String(i + 1).padStart(2, "0")}
              </span>
              {!last && (
                <span className="relative w-px flex-1 overflow-hidden bg-line-strong">
                  <span className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-emerald-bright to-transparent" />
                </span>
              )}
            </div>
            <div className={last ? "pb-0" : "pb-7"}>
              <p className="pt-1.5 text-base font-semibold tracking-tight text-ink">
                {stage.label}
              </p>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-muted">
                {stage.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
