import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import InsightsGrid from "@/components/InsightsGrid";

export const metadata: Metadata = pageMetadata({
  title: "Insights — Embedded Systems, IoT & Edge AI Articles",
  description:
    "Technical articles on embedded systems, IoT, Edge AI, TinyML, machine learning, mobile technology, and product engineering.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Technical Perspectives on Connected Engineering"
        description="Notes on embedded systems, IoT, Edge AI, TinyML, and the engineering decisions behind connected products."
      />

      <section className="relative bg-abyss py-20 lg:py-28">
        <Container>
          <h2 className="sr-only">All articles</h2>
          <InsightsGrid />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
