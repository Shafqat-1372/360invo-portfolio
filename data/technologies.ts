export type TechCategory = {
  category: string;
  label: string;
  items: string[];
  /**
   * Set when the category lists disciplines 360.Invo works in rather than
   * specific tools. Keeps capability claims separable from tool claims.
   */
  disciplineOnly?: boolean;
};

/**
 * Technology stack.
 *
 * ⚠️ Two rules for editing this file:
 *   1. Only list a named tool, framework or platform that 360.Invo has
 *      actually worked with. Do not add brands to look broader.
 *   2. Where a capability is real but the specific toolchain varies by
 *      project, use discipline terms and set `disciplineOnly: true`.
 *
 * The "Software & Web" and "Engineering Workflow" entries below are evidenced
 * by this website itself, which is built and deployed on them.
 */
export const technologies: TechCategory[] = [
  {
    category: "languages",
    label: "Languages",
    items: ["C", "C++", "Python", "TypeScript", "JavaScript"],
  },
  {
    category: "embedded",
    label: "Embedded & Firmware",
    items: [
      "Microcontrollers",
      "RTOS",
      "Embedded Linux",
      "Firmware",
      "Device Drivers",
      "Bare-Metal Development",
      "Real-Time Systems",
    ],
  },
  {
    category: "electronics",
    label: "Electronics & Hardware",
    items: [
      "Schematic Design",
      "PCB Design",
      "Sensor Integration",
      "Power Management",
      "Hardware Bring-Up",
      "Prototyping",
    ],
    disciplineOnly: true,
  },
  {
    category: "connectivity",
    label: "Connectivity & Protocols",
    items: [
      "BLE",
      "Wi-Fi",
      "Cellular",
      "MQTT",
      "LoRa / LoRaWAN",
      "UART / SPI / I2C",
      "Gateways",
    ],
  },
  {
    category: "software",
    label: "Software & Web",
    items: [
      "Next.js",
      "React",
      "Node.js",
      "REST APIs",
      "Tailwind CSS",
      "Cloud Connectivity",
      "System Integration",
    ],
  },
  {
    category: "ai-ml",
    label: "AI & Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Edge AI",
      "TinyML",
      "Model Optimization",
      "On-Device Inference",
    ],
  },
  {
    category: "mobile",
    label: "Mobile",
    items: [
      "Android",
      "iOS",
      "Cross-Platform",
      "API Integration",
      "IoT Applications",
      "Real-Time Monitoring",
    ],
  },
  {
    category: "workflow",
    label: "Engineering Workflow",
    items: ["Git", "CI/CD", "Automated Testing", "Code Review", "Version Control"],
  },
];
