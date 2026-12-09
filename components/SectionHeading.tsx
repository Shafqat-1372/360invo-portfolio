import { cn } from "@/lib/utils";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";

/**
 * Pass-through used when `animate` is false. Declared at module scope: defining
 * it inside the component would create a new type every render, remounting the
 * subtree (and tripping react-hooks/no-create-components-during-render).
 */
function Passthrough({ children }: { children: React.ReactNode; delay?: number }) {
  return <>{children}</>;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
  animate = true,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  /**
   * Set false for headings that sit in the initial viewport. The scroll-reveal
   * hides content until IntersectionObserver runs, which happens only after
   * hydration -- on a throttled connection that delays the paint of an
   * above-the-fold heading and makes it a very late LCP candidate.
   */
  animate?: boolean;
}) {
  const Wrap = animate ? Reveal : Passthrough;

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Wrap>
          <Eyebrow tone="muted" className="mb-5">{eyebrow}</Eyebrow>
        </Wrap>
      )}
      <Wrap delay={0.05}>
        <h2
          className={cn(
            "font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </Wrap>
      {description && (
        <Wrap delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-ink-muted lg:text-lg">
            {description}
          </p>
        </Wrap>
      )}
    </div>
  );
}
