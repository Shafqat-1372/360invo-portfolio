export type TechCategory = {
  category: string;
  label: string;
  items: string[];
};

export const technologies: TechCategory[] = [
  {
    category: "embedded",
    label: "Embedded",
    items: [
      "C",
      "C++",
      "Microcontrollers",
      "RTOS",
      "Embedded Linux",
      "Firmware",
      "Device Drivers",
    ],
  },
  {
    category: "iot",
    label: "IoT",
    items: [
      "BLE",
      "Wi-Fi",
      "Cellular",
      "MQTT",
      "LoRa / LoRaWAN",
      "Sensors",
      "Gateways",
      "Cloud Connectivity",
    ],
  },
  {
    category: "ai-ml",
    label: "AI / ML",
    items: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "Edge AI",
      "TinyML",
      "Computer Vision",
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
];
