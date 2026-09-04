export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the challenge, users, requirements, and constraints.",
  },
  {
    number: "02",
    title: "Architect",
    description: "Define system architecture, technology, hardware, software, and AI strategy.",
  },
  {
    number: "03",
    title: "Prototype",
    description: "Build proof-of-concepts and validate technical feasibility.",
  },
  {
    number: "04",
    title: "Engineer",
    description:
      "Develop hardware integration, firmware, software, connectivity, mobile applications, and AI.",
  },
  {
    number: "05",
    title: "Optimize",
    description: "Improve performance, reliability, power consumption, security, and scalability.",
  },
  {
    number: "06",
    title: "Deploy",
    description: "Prepare the solution for real-world deployment and future evolution.",
  },
];
