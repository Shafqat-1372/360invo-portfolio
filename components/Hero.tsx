import { ChevronDown } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import TechEcosystem from "@/components/TechEcosystem";
import Button from "@/components/Button";
import CornerBrackets from "@/components/CornerBrackets";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-abyss pb-24 pt-40 lg:pb-32 lg:pt-48">
      <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.2]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-[-15%] h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-blue/10 blur-[160px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <div className="hero-in">
            <Eyebrow tone="muted">Technology &amp; Product Engineering</Eyebrow>
          </div>

          {/*
            LCP element. Uses `hero-rise` (transform-only animation) rather than
            `hero-in` so it is never rendered at opacity 0 and stays eligible for
            Largest Contentful Paint from the first frame.
          */}
          <h1
            className="hero-rise font-display text-balance mt-7 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-7xl"
          >
            Engineering Intelligent Solutions
            <br className="hidden sm:block" /> for a{" "}
            <span className="text-emerald-bright underline decoration-emerald/30 decoration-[3px] underline-offset-8">
              Connected World
            </span>
            .
          </h1>

          <p
            style={{ "--hero-delay": "0.12s" } as React.CSSProperties}
            className="hero-in mt-7 max-w-2xl text-balance text-base leading-relaxed text-ink-muted lg:text-lg"
          >
            From embedded systems and IoT to software engineering, AI and intelligent
            connected products, we bring technology disciplines together to solve
            real-world engineering challenges.
          </p>

          <div
            style={{ "--hero-delay": "0.18s" } as React.CSSProperties}
            className="hero-in mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Button href="/contact">Discuss Your Project</Button>
            <Button href="/services" variant="secondary" icon={false}>
              Explore Our Services
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </Button>
          </div>
        </div>

        <div
          style={{ "--hero-delay": "0.24s" } as React.CSSProperties}
          className="hero-in relative mt-20 lg:mt-28"
        >
          <div className="pointer-events-none absolute -inset-x-8 -inset-y-10 rounded-xl border border-line bg-navy/40 backdrop-blur-sm lg:-inset-x-12" />
          <div className="relative rounded-xl px-4 py-10 lg:px-10 lg:py-12">
            <CornerBrackets />
            <TechEcosystem />
          </div>
        </div>
      </Container>
    </section>
  );
}
