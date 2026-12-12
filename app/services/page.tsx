import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ServiceVisual from "@/components/ServiceVisual";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import { services } from "@/data/services";

export const metadata: Metadata = pageMetadata({
  title: "Engineering Services — Embedded, IoT, Software, Mobile & AI",
  description:
    "Seven engineering divisions from 360Invo: embedded engineering, IoT, software engineering, mobile applications, AI and machine learning, Edge AI, and product prototyping.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Engineer"
        title="Seven Engineering Divisions, Built to Work as One System"
        description="Hardware, firmware, connectivity, software and intelligence — engineered together when a product needs all of them, or engaged individually when it needs one."
      />

      <section className="relative bg-abyss py-24 lg:py-32">
        <Container>
          <div className="flex flex-col gap-24 lg:gap-32">
            {services.map((service, i) => (
              <div
                key={service.slug}
                id={service.slug}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <Reveal>
                    <span className="font-display text-6xl font-semibold text-ink-faint/70 lg:text-7xl">
                      {service.number}
                    </span>
                  </Reveal>
                  <Reveal delay={0.05}>
                    <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
                      {service.title}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted lg:text-lg">
                      {service.description}
                    </p>
                  </Reveal>
                  <Reveal delay={0.15}>
                    <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <h3 className="font-mono-label text-xs text-emerald-bright">
                          Problems It Addresses
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2.5">
                          {service.problems.map((problem) => (
                            <li
                              key={problem}
                              className="flex gap-2.5 text-sm leading-relaxed text-ink-muted"
                            >
                              <span
                                className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-emerald-fill"
                                aria-hidden="true"
                              />
                              {problem}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-mono-label text-xs text-ink-faint">
                          Where It Applies
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2.5">
                          {service.applications.map((application) => (
                            <li
                              key={application}
                              className="flex gap-2.5 text-sm leading-relaxed text-ink-muted"
                            >
                              <span
                                className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-teal"
                                aria-hidden="true"
                              />
                              {application}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={0.2}>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {service.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-full border border-line-strong bg-navy-elevated px-3 py-1.5 text-xs font-medium text-ink-muted"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </Reveal>

                  <Reveal delay={0.25}>
                    <Button
                      href={`/contact?service=${service.slug}`}
                      variant="secondary"
                      size="md"
                      className="mt-8"
                    >
                      Discuss a {service.title} Project
                    </Button>
                  </Reveal>
                </div>

                <Reveal delay={0.1} className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex aspect-[4/3] items-center justify-center rounded-3xl border border-line-strong bg-navy-elevated p-10">
                    <ServiceVisual type={service.visual} />
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
