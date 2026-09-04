export type ProjectCategory =
  | "Embedded Product"
  | "IoT Device"
  | "Edge AI"
  | "TinyML"
  | "Mobile IoT"
  | "Smart Sensors"
  | "Connected Products"
  | "Prototype Engineering";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  technology: string[];
  challenge: string;
  approach: string;
  solution: string;
  outcome: string;
};

// These are concept / illustrative engineering scenarios used to demonstrate
// 360.Invo's engineering approach. They are clearly labeled as concept
// projects and do not represent completed client engagements.
export const projects: Project[] = [
  {
    slug: "industrial-vibration-monitoring",
    title: "Industrial Vibration Monitoring Node",
    category: "Edge AI",
    summary:
      "A concept edge-AI sensor node for detecting early signs of mechanical wear on rotating equipment.",
    technology: ["Embedded C", "Accelerometer", "On-Device Inference", "BLE", "Low-Power MCU"],
    challenge:
      "Rotating machinery often fails without warning, and continuously streaming raw vibration data to the cloud is bandwidth-heavy and introduces latency that limits real-time response.",
    approach:
      "Design a battery-powered sensor node that captures vibration signatures locally and evaluates them against a trained anomaly-detection model running directly on the microcontroller.",
    solution:
      "An embedded system pairs a MEMS accelerometer with a low-power MCU running an optimized on-device model. Only classified events and summarized data are transmitted, keeping bandwidth and power consumption low.",
    outcome:
      "Illustrates how Edge AI can move anomaly detection to the point of measurement, reducing reliance on constant connectivity while keeping response time local and immediate.",
  },
  {
    slug: "smart-agriculture-soil-network",
    title: "Smart Agriculture Soil Sensor Network",
    category: "IoT Device",
    summary:
      "A concept distributed sensor network for monitoring soil moisture, temperature, and nutrient conditions across a field.",
    technology: ["LoRaWAN", "Soil Sensors", "Solar Power", "Gateway", "Cloud Connectivity"],
    challenge:
      "Field-scale environmental monitoring requires devices that can operate unattended, over long distances, with minimal power and infrastructure.",
    approach:
      "Architect a low-power sensor network using long-range wireless connectivity, with a gateway aggregating readings from distributed nodes across the field.",
    solution:
      "Solar-assisted sensor nodes report soil conditions on a scheduled interval over LoRaWAN to a local gateway, which forwards aggregated data to a cloud platform for access and analysis.",
    outcome:
      "Demonstrates an end-to-end IoT architecture designed for range, low power, and unattended operation in outdoor conditions.",
  },
  {
    slug: "keyword-spotting-wearable",
    title: "Low-Power Keyword Spotting Wearable",
    category: "TinyML",
    summary:
      "A concept wearable device that recognizes a small set of spoken commands entirely on-device.",
    technology: ["TinyML", "Microphone (PDM)", "Model Quantization", "Low-Power MCU"],
    challenge:
      "Voice-triggered features on small wearables typically depend on continuous cloud connectivity, draining battery life and raising privacy concerns.",
    approach:
      "Train and quantize a compact keyword-spotting model small enough to run continuously within the memory and power envelope of a microcontroller.",
    solution:
      "A microphone feeds audio frames to a quantized neural network running locally on the device, waking downstream functions only when a recognized keyword is detected.",
    outcome:
      "Shows how TinyML enables always-on intelligence on constrained hardware without a constant network connection or cloud dependency.",
  },
  {
    slug: "cold-chain-monitoring-tag",
    title: "Cold Chain Monitoring Tag",
    category: "Smart Sensors",
    summary:
      "A concept connected tag for tracking temperature exposure of sensitive goods during transport.",
    technology: ["BLE", "Temperature Sensors", "Embedded Firmware", "Mobile Application"],
    challenge:
      "Temperature-sensitive shipments need continuous monitoring throughout transport, with visibility that is easy for handlers to check without specialized equipment.",
    approach:
      "Design a compact battery-powered tag that logs temperature continuously and exposes readings via BLE to a companion mobile application.",
    solution:
      "Firmware samples and stores temperature data on a defined interval; a mobile application scans nearby tags to display current status, history, and threshold alerts.",
    outcome:
      "Illustrates a compact embedded-to-mobile pipeline built for logistics visibility without infrastructure-heavy connectivity requirements.",
  },
  {
    slug: "iot-gateway-platform",
    title: "Modular IoT Gateway Platform",
    category: "Connected Products",
    summary:
      "A concept gateway device that bridges multiple sensor protocols to a single cloud connection.",
    technology: ["Embedded Linux", "MQTT", "Wi-Fi", "Cellular", "Device Management"],
    challenge:
      "Facilities often operate a mix of sensors using different wireless protocols, making unified monitoring and remote management difficult.",
    approach:
      "Architect a gateway capable of speaking multiple device-level protocols while presenting a single, consistent data stream upstream.",
    solution:
      "An embedded Linux gateway aggregates data from BLE and Wi-Fi sensors, normalizes it, and publishes it via MQTT over a cellular or Wi-Fi backhaul, with remote device management built in.",
    outcome:
      "Represents a practical architecture for unifying mixed-protocol sensor deployments under a single connected platform.",
  },
  {
    slug: "on-device-defect-inspection",
    title: "On-Device Visual Defect Inspection",
    category: "Edge AI",
    summary:
      "A concept camera-based inspection module that flags visible defects on a production line in real time.",
    technology: ["Computer Vision", "Edge Inference", "Embedded Camera Module", "Industrial I/O"],
    challenge:
      "Manual visual inspection on production lines is inconsistent and difficult to scale, while cloud-based inspection introduces latency incompatible with line speed.",
    approach:
      "Deploy a compact vision model on an embedded device positioned at the inspection point, capable of evaluating each item within the production cycle time.",
    solution:
      "A camera module feeds frames to an optimized computer-vision model running on local inference hardware, triggering an industrial I/O signal when a defect is detected.",
    outcome:
      "Demonstrates real-time decision-making at the edge for time-sensitive industrial inspection scenarios.",
  },
  {
    slug: "remote-asset-tracker",
    title: "Remote Asset Tracker with Companion App",
    category: "Mobile IoT",
    summary:
      "A concept asset-tracking device paired with a mobile application for location and status visibility.",
    technology: ["Cellular", "GNSS", "BLE", "Cross-Platform Mobile App", "Push Notifications"],
    challenge:
      "Organizations moving assets across sites need visibility into location and condition without relying on manual check-ins.",
    approach:
      "Combine a low-power cellular tracker with a mobile application that surfaces live location, status, and configurable alerts.",
    solution:
      "The tracker reports position and status over cellular connectivity; a cross-platform mobile app presents live maps, history, and push notifications for defined events.",
    outcome:
      "Shows an end-to-end embedded-to-mobile flow for remote visibility and control over distributed physical assets.",
  },
  {
    slug: "rapid-prototype-sensor-hub",
    title: "Rapid Prototype: Multi-Sensor Hub",
    category: "Prototype Engineering",
    summary:
      "A concept proof-of-concept build combining multiple sensor types into a single evaluation platform.",
    technology: ["Rapid Prototyping", "Sensor Fusion", "Firmware", "Bench Evaluation"],
    challenge:
      "Early-stage product ideas often need a fast, low-risk way to validate whether a sensing concept is technically feasible before committing to full product engineering.",
    approach:
      "Build a rapid prototype integrating the relevant sensors, a development-grade microcontroller, and minimal firmware to validate core functionality on the bench.",
    solution:
      "A prototyping platform combines several candidate sensors and lightweight firmware, enabling side-by-side evaluation of signal quality and feasibility before architecture decisions are finalized.",
    outcome:
      "Represents how proof-of-concept prototyping de-risks early technical decisions before moving into full engineering.",
  },
];
