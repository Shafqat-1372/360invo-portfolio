import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import SignatureFlow from "@/components/SignatureFlow";
import Reveal from "@/components/Reveal";

export default function PhilosophySection() {
  return (
    <section className="relative border-t border-line bg-navy py-24 lg:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our Philosophy"
          title="Sense. Connect. Understand. Respond."
          description="Every product we engineer follows the same underlying path — from raw physical signal to intelligent, real-world action."
        />
        <Reveal delay={0.15} className="mt-16 lg:mt-20">
          <SignatureFlow />
        </Reveal>
      </Container>
    </section>
  );
}
