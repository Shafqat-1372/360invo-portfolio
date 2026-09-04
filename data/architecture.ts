export type ArchitectureLayer = {
  number: string;
  title: string;
  description: string;
};

export const architectureLayers: ArchitectureLayer[] = [
  {
    number: "01",
    title: "Sensors",
    description: "Physical-world signals — temperature, motion, vibration, image, sound — are captured at the source.",
  },
  {
    number: "02",
    title: "Embedded Device",
    description: "A microcontroller reads, conditions, and processes sensor data in real time.",
  },
  {
    number: "03",
    title: "Connectivity",
    description: "BLE, Wi-Fi, cellular, or LoRa transmits data reliably from the device.",
  },
  {
    number: "04",
    title: "Gateway",
    description: "Local gateways aggregate, buffer, and route data from multiple devices.",
  },
  {
    number: "05",
    title: "Cloud / Platform",
    description: "Data is stored, managed, and made available for processing and access.",
  },
  {
    number: "06",
    title: "Mobile Application",
    description: "Users monitor, configure, and control devices through an intuitive interface.",
  },
  {
    number: "07",
    title: "Analytics / AI",
    description: "Data is analyzed to surface patterns, anomalies, and intelligent decisions.",
  },
];

export const edgeAiFlow = [
  { label: "Sensor", detail: "Captures raw signal from the physical environment." },
  { label: "Microcontroller", detail: "Reads and conditions the incoming data stream." },
  { label: "ML Model", detail: "A trained, optimized model runs directly on-device." },
  { label: "Local Inference", detail: "The model evaluates data without a cloud round-trip." },
  { label: "Decision", detail: "The device determines what the data means, in real time." },
  { label: "Action", detail: "The system responds immediately at the source." },
];

export const edgeAiBenefits = [
  "Lower Latency",
  "Reduced Bandwidth",
  "Improved Privacy",
  "Lower Power",
  "Real-Time Decisions",
  "Offline Capability",
];

export const signatureFlow = [
  { label: "Sense", detail: "Sensors capture real-world signals — motion, temperature, vibration, sound, image." },
  { label: "Connect", detail: "Embedded systems and connectivity move data reliably from device to system." },
  { label: "Understand", detail: "Edge AI and TinyML interpret data directly where it is generated." },
  { label: "Respond", detail: "The system and the people using it act on what the data reveals." },
];
