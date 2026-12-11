import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import SignatureFlow from "@/components/SignatureFlow";
import LeadershipSection from "@/components/LeadershipSection";
import EngineeringVision from "@/components/EngineeringVision";
import WhyUsSection from "@/components/home/WhyUsSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = pageMetadata({
  title: "About — Technology & Engineering Solutions Company",
  description:
    "360.Invo is a multidisciplinary technology and engineering solutions company, bringing embedded engineering, IoT, software, mobile, AI and Edge AI together to build intelligent connected systems.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About 360.Invo"
        title="Engineering the Future of Connected Technology"
      />

      <section className="relative bg-abyss pb-20 pt-16 lg:pb-24 lg:pt-20">
        <Container>
          <SectionHeading
            align="center"
            animate={false}
            eyebrow="Vision"
            title="A Connected World Needs Intelligent Technology"
            description="The physical and digital worlds are converging — through connected devices, edge intelligence, and efficient computing embedded directly into products. We build toward a future where intelligent products are not the exception, but the expectation: automated, responsive, and engineered to work reliably in the real world."
          />
        </Container>
      </section>

      <LeadershipSection />
      <EngineeringVision />
      <section className="relative border-t border-line bg-abyss py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <p className="text-balance text-lg leading-relaxed text-ink lg:text-xl">
                360.Invo is a technology and product engineering company focused on
                developing intelligent and connected technology solutions.
              </p>
              <p className="mt-6 text-base leading-relaxed text-ink-muted lg:text-lg">
                Our expertise spans Embedded Systems, IoT, Mobile Applications, Edge
                AI, TinyML, and Product Engineering.
              </p>
              <p className="mt-6 text-base leading-relaxed text-ink-muted lg:text-lg">
                We believe successful technology products require hardware, firmware,
                software, connectivity, and intelligence to work together as one
                ecosystem.
              </p>
              <p className="mt-6 text-base leading-relaxed text-ink-muted lg:text-lg">
                Our goal is to help businesses and innovators turn ideas into reliable
                technology products that can sense, connect, understand, and respond.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-line-strong bg-navy-elevated p-8 lg:p-10">
                <span className="font-mono-label text-xs text-emerald-bright">
                  How We Think
                </span>
                <div className="mt-8">
                  <SignatureFlow />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <WhyUsSection />
      <CTASection />
    </>
  );
}
