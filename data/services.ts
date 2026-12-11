export type Service = {
  number: string;
  slug: string;
  title: string;
  description: string;
  /** The engineering problems this division is engaged to solve. */
  problems: string[];
  /** Where the discipline typically applies. Illustrative, not a client list. */
  applications: string[];
  capabilities: string[];
  visual: "embedded" | "iot" | "software" | "mobile" | "aiml" | "edgeai" | "prototyping";
};

/**
 * The seven engineering divisions 360.Invo offers.
 *
 * Capability tags describe the discipline each division covers — they are not
 * claims of completed commercial deployments. No client names, project
 * outcomes, certifications or delivery metrics appear anywhere in this file,
 * and none should be added without verification.
 */
export const services: Service[] = [
  {
    number: "01",
    slug: "embedded-engineering",
    title: "Embedded Engineering",
    description:
      "Hardware and firmware engineered together, so the electronics and the code that drives them are designed as one system rather than handed between teams.",
    problems: [
      "Firmware that cannot meet real-time or power constraints",
      "Hardware and software designed in isolation, then forced to integrate",
      "Products that behave unpredictably outside the lab",
    ],
    applications: [
      "Industrial monitoring equipment",
      "Battery-powered sensing devices",
      "Control and instrumentation systems",
    ],
    capabilities: [
      "Embedded Firmware",
      "Microcontroller Programming",
      "RTOS",
      "Device Drivers",
      "Electronics Engineering",
      "PCB Design & Prototyping",
      "Hardware-Software Integration",
      "Real-Time Systems",
      "Power Optimization",
    ],
    visual: "embedded",
  },
  {
    number: "02",
    slug: "internet-of-things",
    title: "Internet of Things",
    description:
      "Devices that sense reliably, connect over the right protocol for the environment, and keep working when the network does not.",
    problems: [
      "Devices that lose data when connectivity drops",
      "Protocol choices that do not survive the deployment environment",
      "Fleets that cannot be monitored or updated once shipped",
    ],
    applications: [
      "Industrial IoT and remote monitoring",
      "Environmental and agricultural sensing",
      "Connected equipment and asset tracking",
    ],
    capabilities: [
      "IoT Device Development",
      "Smart Sensor Integration",
      "Wireless Communication",
      "Industrial IoT",
      "Connected Devices",
      "Gateway Engineering",
      "IoT System Integration",
    ],
    visual: "iot",
  },
  {
    number: "03",
    slug: "software-engineering",
    title: "Software Engineering",
    description:
      "The web applications, services and APIs that turn device data into something a business can act on — architected for maintainability, not just launch day.",
    problems: [
      "Device data that never reaches a usable interface",
      "Systems that cannot be extended as requirements grow",
      "Integrations that break whenever one side changes",
    ],
    applications: [
      "Monitoring and operations dashboards",
      "Cloud-connected device backends",
      "Internal tools and business systems",
    ],
    capabilities: [
      "Custom Software Development",
      "Web Application Development",
      "Backend Development",
      "API Development",
      "Cloud-Connected Applications",
      "System Integration",
      "System Architecture",
    ],
    visual: "software",
  },
  {
    number: "04",
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    description:
      "Applications that put control of a connected product in the user's hand, including the device communication layer most mobile work leaves out.",
    problems: [
      "Connected products with no usable control interface",
      "Mobile apps that cannot talk reliably to hardware",
      "Separate codebases drifting apart across platforms",
    ],
    applications: [
      "Device companion and provisioning apps",
      "Real-time monitoring applications",
      "Field and operations tools",
    ],
    capabilities: [
      "Android Development",
      "iOS Development",
      "Cross-Platform Applications",
      "IoT-Connected Applications",
      "BLE & Device Communication",
      "API Integration",
    ],
    visual: "mobile",
  },
  {
    number: "05",
    slug: "artificial-intelligence-machine-learning",
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Models applied where they earn their place — turning signals, images and operational data into decisions, rather than adding intelligence for its own sake.",
    problems: [
      "Collected data that produces no actionable insight",
      "Manual inspection and classification that does not scale",
      "Models that work in notebooks but not in production",
    ],
    applications: [
      "Anomaly and fault detection",
      "Visual inspection and classification",
      "Predictive and data-driven systems",
    ],
    capabilities: [
      "Machine Learning Applications",
      "Computer Vision",
      "Intelligent Automation",
      "Data-Driven Applications",
      "Model Development",
      "AI System Integration",
    ],
    visual: "aiml",
  },
  {
    number: "06",
    slug: "edge-ai-intelligent-systems",
    title: "Edge AI & Intelligent Systems",
    description:
      "Intelligence that runs on the device itself — where latency, bandwidth, privacy or connectivity rule out sending data to the cloud.",
    problems: [
      "Decisions that cannot wait for a cloud round-trip",
      "Bandwidth or connectivity costs that make streaming impractical",
      "Data that should not leave the device",
    ],
    applications: [
      "On-device anomaly detection",
      "Keyword spotting and audio sensing",
      "Real-time vision on constrained hardware",
    ],
    capabilities: [
      "Edge AI Implementation",
      "TinyML",
      "On-Device Inference",
      "AI-Enabled Embedded Systems",
      "Model Optimization",
      "Real-Time Processing",
    ],
    visual: "edgeai",
  },
  {
    number: "07",
    slug: "product-engineering-prototyping",
    title: "Product Engineering & Prototyping",
    description:
      "Taking an idea far enough to prove it — architecture, a working prototype, and the testing needed to know whether it holds up.",
    problems: [
      "Concepts with no evidence they are technically feasible",
      "Prototypes that cannot become products",
      "Architecture decisions made too late to change cheaply",
    ],
    applications: [
      "Proof-of-concept development",
      "Technical feasibility studies",
      "Pre-production prototypes",
    ],
    capabilities: [
      "Technical Research & Development",
      "Proof of Concept",
      "Hardware & Software Prototyping",
      "Product Architecture",
      "Testing & Validation",
      "System Integration",
    ],
    visual: "prototyping",
  },
];
