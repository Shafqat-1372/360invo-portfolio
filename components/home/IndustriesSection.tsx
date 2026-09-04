import {
  Factory,
  Cog,
  HeartPulse,
  Car,
  Sprout,
  Zap,
  Cpu,
  Building2,
  Truck,
  Bot,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { industries } from "@/data/industries";

const icons: LucideIcon[] = [
  Cog,
  Factory,
  HeartPulse,
  Car,
  Sprout,
  Zap,
  Cpu,
  Building2,
  Truck,
  Bot,
  Leaf,
];

export default function IndustriesSection() {
  return (
    <section className="relative border-t border-line bg-abyss py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title="Technology With Real-World Applications"
          description="The same core engineering disciplines apply across a wide range of physical and connected environments."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-16 lg:grid-cols-4">
          {industries.map((industry, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={industry.name} delay={(i % 4) * 0.06}>
                <div className="group flex h-full flex-col rounded-2xl border border-line-strong bg-navy-elevated p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong/80 hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)]">
                  <Icon className="h-5 w-5 text-ink-faint transition-colors duration-200 group-hover:text-emerald-bright" strokeWidth={1.6} />
                  <h3 className="font-display mt-4 text-base font-semibold tracking-tight text-ink">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {industry.description}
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
