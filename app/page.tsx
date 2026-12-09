import Hero from "@/components/Hero";
import PhilosophySection from "@/components/home/PhilosophySection";
import Intro from "@/components/home/Intro";
import ServicesSection from "@/components/home/ServicesSection";
import EdgeAISection from "@/components/home/EdgeAISection";
import IoTArchitectureSection from "@/components/home/IoTArchitectureSection";
import ProcessSection from "@/components/home/ProcessSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import TechStackSection from "@/components/home/TechStackSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import ProjectsPreviewSection from "@/components/home/ProjectsPreviewSection";
import FounderNote from "@/components/home/FounderNote";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <PhilosophySection />
      <Intro />
      <ServicesSection />
      <EdgeAISection />
      <IoTArchitectureSection />
      <ProcessSection />
      <WhyUsSection />
      <TechStackSection />
      <IndustriesSection />
      <ProjectsPreviewSection />
      <FounderNote />
      <CTASection />
    </>
  );
}
