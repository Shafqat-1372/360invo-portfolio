import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-abyss pb-20 pt-36 lg:pb-24 lg:pt-44">
      <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-[-20%] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue/8 blur-[150px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="max-w-3xl">
          <Eyebrow tone="muted">{eyebrow}</Eyebrow>
          <h1 className="font-display text-balance mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-ink-muted lg:text-lg">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
