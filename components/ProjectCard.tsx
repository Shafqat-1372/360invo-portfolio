import Link from "next/link";
import { ArrowUpRight, Cpu, Radio, BrainCircuit, Waves, Smartphone, Gauge, Boxes, FlaskConical } from "lucide-react";
import type { Project } from "@/data/projects";
import Reveal from "@/components/Reveal";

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

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const Icon = categoryIcon[project.category];

  return (
    <Reveal delay={(index % 3) * 0.08}>
      <Link
        href={`/projects/${project.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line-strong bg-navy-elevated transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong/80 hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)]"
      >
        <div className="bg-grid relative flex h-44 items-center justify-center overflow-hidden border-b border-line-strong bg-navy-soft">
          <div
            className="pointer-events-none absolute inset-0 opacity-25 transition-opacity duration-300 group-hover:opacity-40"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(14,164,114,0.2), transparent 55%), radial-gradient(circle at 75% 70%, rgba(31,169,201,0.14), transparent 55%)",
            }}
          />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-line-strong bg-navy transition-transform duration-300 group-hover:scale-105">
            <Icon className="h-7 w-7 text-emerald-bright" strokeWidth={1.5} />
          </div>
          <span className="font-mono-label absolute left-4 top-4 rounded-full border border-line-strong bg-navy/80 px-2.5 py-1 text-[11px] text-ink-faint">
            Concept Project
          </span>
        </div>

        <div className="flex flex-1 flex-col p-7">
          <span className="font-mono-label text-xs text-teal">{project.category}</span>
          <h3 className="font-display mt-3 text-xl font-semibold tracking-tight text-ink">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technology.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line-strong px-2.5 py-1 text-[11px] font-medium text-ink-faint"
              >
                {tech}
              </span>
            ))}
          </div>

          <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-emerald-bright">
            View Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
