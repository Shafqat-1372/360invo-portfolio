import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Cpu, Radio, BrainCircuit, Waves, Smartphone, Gauge, Boxes, FlaskConical } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import CTASection from "@/components/CTASection";
import { projects, type Project } from "@/data/projects";
import ProjectPipeline from "@/components/ProjectPipeline";
import { pageMetadata } from "@/lib/metadata";

const categoryIcon: Record<Project["category"], typeof Cpu> = {
  "Embedded Product": Cpu,
  "IoT Device": Radio,
  "Edge AI": BrainCircuit,
  TinyML: Waves,
  "Mobile IoT": Smartphone,
  "Smart Sensors": Gauge,
  "Connected Products": Boxes,
  "Prototype Engineering": FlaskConical,
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — Case Study`,
    description: project.summary,
    path: `/projects/${slug}`,
    type: "article",
  });
}

const sections = [
  { key: "challenge", label: "The Challenge" },
  { key: "approach", label: "The Approach" },
  { key: "solution", label: "The Engineering" },
  { key: "outcome", label: "The Result" },
] as const;

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const Icon = categoryIcon[project.category];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-abyss pb-16 pt-36 lg:pb-20 lg:pt-44">
        <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.3]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-1/2 top-[-20%] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-fill/15 blur-[130px]"
          aria-hidden="true"
        />
        <Container className="relative">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-emerald-bright"
            >
              <ArrowLeft className="h-4 w-4" />
              All Projects
            </Link>
          </Reveal>

          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal delay={0.05}>
                <div className="flex items-center gap-3">
                  <span className="font-mono-label rounded-full border border-line-strong bg-navy-elevated px-3 py-1 text-[11px] text-ink-faint">
                    {project.kind === "portfolio" ? "Portfolio Project" : "Concept Project"}
                  </span>
                  <Eyebrow tone="teal">{project.category}</Eyebrow>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="font-display text-balance mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                  {project.title}
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted lg:text-lg">
                  {project.summary}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-line-strong bg-navy-elevated">
                <Icon className="h-10 w-10 text-emerald-bright" strokeWidth={1.4} />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="mt-8">
            <div className="flex flex-wrap gap-2">
              {project.technology.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line-strong bg-navy-elevated px-3.5 py-1.5 text-xs font-medium text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Technical pipeline — the system described stage by stage. */}
      <section className="relative border-b border-line bg-navy py-20 lg:py-24">
        <Container>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow tone="muted" className="mb-5">
                  Technical Pipeline
                </Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display text-balance text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                  How the system is put together
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
                  Each stage below describes the structure of the system, from
                  signal acquisition through to the decision it produces.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 rounded-2xl border border-line-strong bg-navy-elevated p-5">
                  <h3 className="font-mono-label text-[11px] text-ink-faint">Stack</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technology.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-line-strong px-3 py-1 text-xs font-medium text-ink-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-line-strong bg-navy-elevated p-7 lg:p-9">
                <ProjectPipeline stages={project.stages} />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative bg-abyss py-20 lg:py-28">
        <Container>
          <div className="mx-auto max-w-3xl divide-y divide-line">
            {sections.map((section, i) => (
              <Reveal key={section.key} delay={i * 0.05} className="py-10 first:pt-0 last:pb-0">
                <span className="font-mono-label text-xs text-emerald-bright">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                  {section.label}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted lg:text-lg">
                  {project[section.key]}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
