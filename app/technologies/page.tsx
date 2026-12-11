import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { technologies } from "@/data/technologies";

export const metadata: Metadata = pageMetadata({
  title: "Technologies — Embedded, IoT, Software, AI/ML & Mobile",
  description:
    "The technology stack behind 360.Invo's engineering work across embedded systems, IoT connectivity, software, AI and machine learning, and mobile development.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology Stack"
        title="The Tools Behind the Engineering"
        description="A working stack spanning embedded systems, connectivity, artificial intelligence, and mobile — selected for reliability, not novelty."
      />

      <section className="relative bg-abyss py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {technologies.map((group, i) => (
              <Reveal key={group.category} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-3xl border border-line-strong bg-navy-elevated p-8 lg:p-10">
                  <span className="font-mono-label text-xs text-teal">{group.label}</span>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-line-strong bg-navy px-3.5 py-2 text-sm font-medium text-ink-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-14">
            <div className="rounded-3xl border border-line bg-navy-elevated/50 p-8 text-sm leading-relaxed text-ink-faint lg:p-10">
              This stack reflects the tools and platforms we actually use in engineering
              work. It is intentionally kept current — technologies are added as they
              enter active use, not listed speculatively.
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
