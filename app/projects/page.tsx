import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = pageMetadata({
  title: "Projects — Engineering Case Studies",
  description:
    "Delivered engineering work across embedded systems, IoT, Edge AI, TinyML and secure connected products.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Work"
        title="Selected Projects"
        description="Engineering work across embedded firmware, cellular IoT, secure multi-MCU systems and on-device machine learning. Each case study sets out the problem, the approach and how the system is put together."
      />

      <section className="relative bg-abyss py-20 lg:py-28">
        <Container>
          <h2 className="sr-only">All projects</h2>
          <ProjectsGrid />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
