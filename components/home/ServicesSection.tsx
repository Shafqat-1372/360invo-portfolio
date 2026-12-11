import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";

export default function ServicesSection() {
  return (
    <section className="relative border-t border-line bg-abyss py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="What We Engineer"
          title="Seven Disciplines. One Connected System."
          description="Every product we build draws on the same integrated set of engineering capabilities — combined differently depending on what the problem requires."
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
