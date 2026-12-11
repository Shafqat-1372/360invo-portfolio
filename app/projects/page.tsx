import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = pageMetadata({
  title: "Projects — Engineering Case Studies",
  description:
    "Concept engineering projects across embedded systems, IoT devices, Edge AI, TinyML, mobile IoT, and connected products.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Work"
        title="Concept Projects & Engineering Scenarios"
        description="Illustrative case studies built to demonstrate how we approach real engineering challenges. These are concept projects, not completed client engagements — clearly labeled as such."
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
