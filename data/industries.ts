export type Industry = {
  name: string;
  description: string;
};

export const industries: Industry[] = [
  {
    name: "Industrial Automation",
    description: "Sensing, control, and connectivity for automated industrial processes.",
  },
  {
    name: "Manufacturing",
    description: "Embedded monitoring and edge intelligence on the production floor.",
  },
  {
    name: "Healthcare Technology",
    description: "Reliable, connected embedded systems for health-focused devices.",
  },
  {
    name: "Automotive",
    description: "Embedded systems and sensor integration for connected vehicles.",
  },
  {
    name: "Smart Agriculture",
    description: "Field sensors and connected devices for agricultural monitoring.",
  },
  {
    name: "Energy & Utilities",
    description: "Remote monitoring and connected infrastructure for energy systems.",
  },
  {
    name: "Consumer Electronics",
    description: "Embedded and connected product engineering for consumer devices.",
  },
  {
    name: "Smart Buildings",
    description: "Sensor networks and automation for intelligent building systems.",
  },
  {
    name: "Logistics",
    description: "Connected tracking and monitoring across supply chains.",
  },
  {
    name: "Robotics",
    description: "Embedded control systems and edge intelligence for robotic platforms.",
  },
  {
    name: "Environmental Monitoring",
    description: "Distributed sensing for environmental and climate data collection.",
  },
];

/**
 * Sectors 360Invo is expanding into.
 *
 * ⚠️ EDIT ME — intentionally empty.
 *
 * While this list is empty nothing extra renders, so the site never implies
 * delivered work in a sector where there is none. Add an entry only when the
 * expansion is real, and keep the wording about capability rather than
 * completed engagements. Example shape:
 *
 *   { name: "Human Resources Technology",
 *     description: "<what the engineering capability is, not who it was for>" }
 */
export const emergingSectors: Industry[] = [];
