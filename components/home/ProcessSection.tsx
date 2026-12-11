import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { processSteps } from "@/data/process";

export default function ProcessSection() {
  return (
    <section className="relative border-t border-line bg-navy py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Engineering Approach"
          title="From Idea to Intelligent Product"
          description="A structured path from concept to a reliable, real-world technology product. Engage the full sequence for integrated product development, or bring us in for a single stage."
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line-strong bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={(i % 3) * 0.07} y={16} className="bg-navy-elevated">
              <div className="flex h-full flex-col p-8">
                <span className="font-mono-label text-xs text-emerald-bright">
                  {step.number}
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
