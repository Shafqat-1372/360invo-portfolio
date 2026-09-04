import { Target, ShieldCheck, Rocket, Users } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { pillars } from "@/data/pillars";

const icons = [Target, ShieldCheck, Rocket, Users];

export default function WhyUsSection() {
  return (
    <section className="relative border-t border-line bg-abyss py-24 lg:py-32">
      <Container>
        <SectionHeading eyebrow="Why 360.Invo" title="Engineering With Purpose" align="center" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {pillars.map((pillar, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={pillar.number} delay={i * 0.08}>
                <div className="group flex h-full flex-col rounded-2xl border border-line-strong bg-navy-elevated p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong/80 hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line-strong bg-navy transition-colors duration-300 group-hover:border-emerald">
                    <Icon className="h-5 w-5 text-emerald-bright" strokeWidth={1.6} />
                  </div>
                  <span className="font-mono-label mt-6 text-xs text-ink-faint">
                    {pillar.number}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-semibold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
