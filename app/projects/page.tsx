import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = pageMetadata({
  title: "Projects — Engineering Case Studies",
  description:
    "Delivered engineering work and concept studies across embedded systems, IoT devices, Edge AI, TinyML, and connected products.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Work"
        title="Selected Projects"
        description="Delivered engineering work alongside illustrative case studies. Each card and page is labelled — “Portfolio Project” for completed work, “Concept Project” for scenarios written to demonstrate an approach — so the two are never conflated."
      />

      <section className="relative bg-abyss py-20 lg:py-28">
        <Container>
          <h2 className="sr-only">All concept projects</h2>
          <ProjectsGrid />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
