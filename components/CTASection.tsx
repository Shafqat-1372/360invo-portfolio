import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-abyss py-24 lg:py-32">
      <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-fill/6 blur-[160px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="font-display text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Have an Idea?
              <br />
              Let&apos;s Engineer It.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 text-balance text-base leading-relaxed text-ink-muted lg:text-lg">
              Engage us for a single engineering discipline or for integrated product
              development — from embedded and electronics through to software, mobile
              and applied intelligence.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact">Discuss Your Project</Button>
              <Button href="/contact#talk" variant="secondary" icon={false}>
                Request a Technical Consultation
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
