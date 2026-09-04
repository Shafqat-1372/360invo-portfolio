import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPreviewSection() {
  const featured = projects.slice(0, 3);

  return (
    <section className="relative border-t border-line bg-navy py-24 lg:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Engineering Work"
            title="Concept Projects & Engineering Scenarios"
            description="Illustrative case studies demonstrating how we approach real engineering challenges across embedded, IoT, and Edge AI systems."
          />
          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink-faint hover:bg-white/[0.03]"
            >
              View All Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
