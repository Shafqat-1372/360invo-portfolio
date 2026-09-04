import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-abyss py-24 lg:py-32">
      <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/6 blur-[160px]"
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
              Whether you are exploring a new product, developing an IoT solution,
              building an embedded system, or bringing AI to the edge, let&apos;s discuss
              what we can build together.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald px-7 py-3.5 text-sm font-semibold text-abyss transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contact#talk"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink-faint hover:bg-white/[0.03]"
              >
                Talk to an Engineer
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
