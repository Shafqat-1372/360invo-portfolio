export type EcosystemNode = {
  id: string;
  label: string;
  detail: string;
  icon: "sensor" | "mcu" | "embedded" | "connectivity" | "edgeai" | "mobile" | "product";
};

export const ecosystemNodes: EcosystemNode[] = [
  {
    id: "sensor",
    label: "Sensor",
    detail: "Captures real-world signal — motion, temperature, vibration, sound, image.",
    icon: "sensor",
  },
  {
    id: "mcu",
    label: "Microcontroller",
    detail: "Reads and conditions incoming data at the source.",
    icon: "mcu",
  },
  {
    id: "embedded",
    label: "Embedded System",
    detail: "Firmware processes and prepares data in real time.",
    icon: "embedded",
  },
  {
    id: "connectivity",
    label: "IoT Connectivity",
    detail: "BLE, Wi-Fi, cellular, or LoRa moves data reliably.",
    icon: "connectivity",
  },
  {
    id: "edgeai",
    label: "Edge AI / TinyML",
    detail: "Intelligence runs directly on constrained hardware.",
    icon: "edgeai",
  },
  {
    id: "mobile",
    label: "Mobile Application",
    detail: "Gives people visibility and control over the system.",
    icon: "mobile",
  },
  {
    id: "product",
    label: "Intelligent Product",
    detail: "A connected system that senses, understands, and responds.",
    icon: "product",
  },
];
