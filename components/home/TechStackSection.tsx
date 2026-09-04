import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { technologies } from "@/data/technologies";

export default function TechStackSection() {
  return (
    <section className="relative border-t border-line bg-navy py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Technology Stack"
          title="The Tools Behind the Engineering"
          description="A working technology stack spanning embedded systems, connectivity, artificial intelligence, and mobile."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {technologies.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-line-strong bg-navy-elevated p-7">
                <span className="font-mono-label text-xs text-teal">{group.label}</span>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line-strong bg-navy px-3 py-1.5 text-xs font-medium text-ink-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
