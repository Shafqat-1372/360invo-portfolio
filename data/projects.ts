export type ProjectCategory =
  | "Embedded Product"
  | "IoT Device"
  | "Edge AI"
  | "TinyML"
  | "Mobile IoT"
  | "Smart Sensors"
  | "Connected Products"
  | "Prototype Engineering";

/**
 * Distinguishes real delivered engineering work from the illustrative
 * scenarios that were written to demonstrate an approach. The badge on every
 * card and case-study page is driven by this, so the two can never be
 * conflated.
 */
export type ProjectKind = "concept" | "portfolio";

/** One stage in a project's signal/data pipeline, rendered as a diagram. */
export type ProjectStage = {
  label: string;
  detail: string;
};

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: string;
  category: ProjectCategory;
  summary: string;
  technology: string[];
  challenge: string;
  approach: string;
  solution: string;
  outcome: string;
  /**
   * The technical pipeline, stage by stage. Describes the structure of the
   * system — not performance figures, which are only stated where the source
   * material states them.
   */
  stages: ProjectStage[];
};

// These are concept / illustrative engineering scenarios used to demonstrate
// 360Invo's engineering approach. They are clearly labeled as concept
// projects and do not represent completed client engagements.
export const projects: Project[] = [
  {
    slug: "industrial-vibration-monitoring",
    kind: "concept",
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
    stages: [
      { label: "Accelerometer", detail: "Triaxial vibration captured at the machine mount." },
      { label: "Conditioning", detail: "Signal filtered and windowed ahead of analysis." },
      { label: "Spectral Analysis", detail: "FFT converts the window to a frequency picture." },
      { label: "Classification", detail: "Condition inferred on-device from spectral features." },
      { label: "Alert", detail: "Change in machine state raised without a cloud round-trip." },
    ],
  },
  {
    slug: "smart-agriculture-soil-network",
    kind: "concept",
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
    stages: [
      { label: "Soil Probes", detail: "Moisture, temperature and conductivity sampled in the field." },
      { label: "Node MCU", detail: "Low-power node aggregates readings between sleep cycles." },
      { label: "Long-Range Link", detail: "Readings relayed over a low-bandwidth rural link." },
      { label: "Gateway", detail: "Field data consolidated and forwarded upstream." },
      { label: "Irrigation Insight", detail: "Trends surfaced for irrigation decisions." },
    ],
  },
  {
    slug: "keyword-spotting-wearable",
    kind: "concept",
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
    stages: [
      { label: "Microphone", detail: "Continuous audio captured at low power." },
      { label: "Feature Extraction", detail: "Audio reduced to a compact spectral representation." },
      { label: "TinyML Model", detail: "A small always-on network listens for the target word." },
      { label: "Wake Decision", detail: "The device wakes only on a confident match." },
      { label: "Action", detail: "Downstream processing starts, battery preserved until then." },
    ],
  },
  {
    slug: "cold-chain-monitoring-tag",
    kind: "concept",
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
    stages: [
      { label: "Temperature Sensor", detail: "Cold-chain temperature sampled on a fixed interval." },
      { label: "Excursion Logic", detail: "Readings compared against the permitted band." },
      { label: "Local Log", detail: "Timestamped history retained on the tag itself." },
      { label: "BLE Readout", detail: "History transferred when a reader comes into range." },
      { label: "Chain of Custody", detail: "A continuous record travels with the goods." },
    ],
  },
  {
    slug: "iot-gateway-platform",
    kind: "concept",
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
    stages: [
      { label: "Field Devices", detail: "Heterogeneous sensors speaking different protocols." },
      { label: "Protocol Bridge", detail: "Payloads normalised into one internal format." },
      { label: "Buffering", detail: "Data retained locally when the uplink is unavailable." },
      { label: "Secure Uplink", detail: "Authenticated transport to the platform." },
      { label: "Fleet View", detail: "Devices monitored and updated as one estate." },
    ],
  },
  {
    slug: "on-device-defect-inspection",
    kind: "concept",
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
    stages: [
      { label: "Camera", detail: "Frames captured at the inspection point." },
      { label: "Pre-processing", detail: "Frames normalised for lighting and alignment." },
      { label: "Vision Model", detail: "A quantised network scores each frame on-device." },
      { label: "Decision", detail: "Pass or fail determined within the line's cycle time." },
      { label: "Actuation", detail: "Result signalled to the line without leaving the machine." },
    ],
  },
  {
    slug: "remote-asset-tracker",
    kind: "concept",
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
    stages: [
      { label: "Location Fix", detail: "Position acquired on a duty-cycled schedule." },
      { label: "Motion Gate", detail: "Fixes taken only when movement is detected." },
      { label: "Store & Forward", detail: "Positions buffered through connectivity gaps." },
      { label: "Cellular Uplink", detail: "Batched reports sent when coverage returns." },
      { label: "Asset History", detail: "Movement reconstructed from the reported track." },
    ],
  },
  {
    slug: "rapid-prototype-sensor-hub",
    kind: "concept",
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
    stages: [
      { label: "Candidate Sensors", detail: "Several options wired to a common harness." },
      { label: "Dev-Grade MCU", detail: "Development board hosts minimal bring-up firmware." },
      { label: "Signal Capture", detail: "Raw output logged under identical conditions." },
      { label: "Side-by-Side", detail: "Signal quality compared across candidates." },
      { label: "Design Decision", detail: "Architecture choices de-risked before committing." },
    ],
  },

  // ---------------------------------------------------------------------------
  // Portfolio projects — real engineering work.
  //
  // Content is drawn from the owner's own published portfolio and his two
  // technical write-ups. Figures that appear below (sample counts, accuracy,
  // latency) are HIS stated results, reproduced as published; none were
  // invented here. No client names or deployment claims appear, because none
  // were stated.
  // ---------------------------------------------------------------------------
  {
    slug: "real-time-edge-ai-vibration-anomaly-detection",
    kind: "portfolio",
    title: "Real-Time Edge AI Vibration Anomaly Detection",
    category: "Edge AI",
    summary:
      "An embedded Edge AI pipeline that filters, transforms and classifies vibration data entirely on a resource-constrained MCU, rather than offloading to a server.",
    technology: ["C99", "ARM Cortex-M", "FreeRTOS", "TinyML", "FFT / DSP", "INT8 Quantisation"],
    challenge:
      "Predictive maintenance needs vibration analysis and anomaly classification running directly on a resource-constrained MCU — filtering, FFT, feature extraction and inference all in one deterministic pipeline, not offloaded to a server.",
    approach:
      "The signal is filtered, windowed and transformed via FFT for spectral analysis, with seven engineered vibration features computed per window. The pipeline was architected for ARM Cortex-M / STM32-class targets, where every stage has to fit a fixed time budget.",
    solution:
      "A compact 7-16-3 multilayer perceptron, quantised to INT8, classifies machine condition on-device. A Python reference implementation runs alongside the embedded C core, and cross-language golden-vector testing keeps the two in agreement.",
    outcome:
      "The DSP, feature-engineering and inference stages were built and validated as a single deterministic pipeline, with the Python reference used to cross-validate the embedded C implementation.",
    stages: [
      { label: "Vibration Input", detail: "Raw signal acquired on an ARM Cortex-M class target." },
      { label: "DSP Filtering", detail: "Signal filtered and windowed for analysis." },
      { label: "FFT", detail: "Window transformed for spectral analysis." },
      { label: "Feature Engineering", detail: "Seven engineered features computed per window." },
      { label: "INT8 Inference", detail: "A 7-16-3 MLP, quantised to INT8, classifies condition." },
      { label: "Golden-Vector Check", detail: "Python reference and embedded C kept in agreement." },
    ],
  },
  {
    slug: "smart-iot-monitoring-system",
    kind: "portfolio",
    title: "Smart IoT Monitoring System",
    category: "IoT Device",
    summary:
      "Low-power industrial telemetry over NB-IoT, built on Zephyr RTOS, with the networking stack, security and OTA fitted into a few hundred kilobytes of RAM.",
    technology: ["nRF9160", "Zephyr RTOS", "NB-IoT", "mbedTLS", "DTLS", "Golioth"],
    challenge:
      "Cellular IoT firmware has to solve three problems at once: fitting a full networking stack into a few hundred kilobytes of RAM, securing links between components, and transmitting reliably over intermittent cellular connections. The nRF9160 offers 1 MB flash and 256 KB RAM to do it in.",
    approach:
      "Measurement before optimisation — Zephyr's ram_report, rom_report and puncover identify what actually consumes memory, rather than guessing. Stacks and heap are right-sized from observed high-water marks, unused subsystems such as shells, IPv6 and filesystems are disabled, and the mbedTLS cipher-suite list is cut to the one suite the cloud actually uses.",
    solution:
      "Devices authenticate over DTLS using PSK-ID and PSK. Device state and time-series telemetry are kept separate, and remote procedure calls and over-the-air updates are handled without direct device-to-app communication.",
    outcome:
      "Memory discipline leaves room for TLS and OTA, which is what makes the product manageable and updatable in the field — the three constraints reinforce one another rather than competing.",
    stages: [
      { label: "Telemetry", detail: "Industrial measurements gathered on the nRF9160." },
      { label: "Memory Budget", detail: "Stacks, heap and cipher suites sized from measured use." },
      { label: "DTLS Session", detail: "Device authenticates with PSK-ID and PSK." },
      { label: "NB-IoT Uplink", detail: "Data carried over a low-power cellular link." },
      { label: "State vs Stream", detail: "Device state kept separate from time-series telemetry." },
      { label: "OTA", detail: "Firmware updated remotely without app-to-device coupling." },
    ],
  },
  {
    slug: "secure-multi-mcu-smart-access",
    kind: "portfolio",
    title: "Secure Multi-MCU Smart Access",
    category: "Embedded Product",
    summary:
      "A multi-MCU access-control platform with an authenticated inter-processor protocol, validated with fault injection and fuzzing.",
    technology: ["nRF52840", "ESP32", "nRF9160", "HMAC", "Fault Injection", "Fuzzing"],
    challenge:
      "When an access-control system spans several microcontrollers, the UART links between them become part of the attack surface. The threat model has to cover spoofing, replay and tampering — not just external network attacks.",
    approach:
      "A challenge-response handshake over a shared secret provisioned at manufacture: the controller sends a request with a fresh nonce, and the responder returns an HMAC over the nonce and the command. Because the nonce changes every time, the same command produces a different authentication tag on every exchange, which is what defeats replay.",
    solution:
      "Messages are framed with MACs for tamper detection, MAC comparison is constant-time, and malformed frames are rejected early. The protocol was validated with fault injection and fuzzing rather than only functional testing.",
    outcome:
      "Secure links between the microcontrollers are what make it safe for an edge node to take a physical action on another processor's say-so.",
    stages: [
      { label: "Controller", detail: "Issues a command with a freshly generated nonce." },
      { label: "Authenticated UART", detail: "HMAC computed over the nonce and the command." },
      { label: "Nonce Freshness", detail: "The same command yields a different tag every exchange." },
      { label: "Frame Validation", detail: "Constant-time MAC compare; malformed frames rejected early." },
      { label: "Edge Node", detail: "Acts only on a command it can prove is authentic." },
      { label: "Adversarial Test", detail: "Protocol exercised with fault injection and fuzzing." },
    ],
  },
  {
    slug: "smart-foot-analytics",
    kind: "portfolio",
    title: "Smart Foot Analytics",
    category: "TinyML",
    summary:
      "A gait-analysis research prototype: a 16-sensor FSR array, hard real-time firmware, and a quantised neural network classifying on-device.",
    technology: ["TinyML", "FSR Sensor Array", "TensorFlow Lite Micro", "BLE 5.0", "DMA", "FIR Filtering"],
    challenge:
      "Portable gait analysis has to classify in real time on embedded hardware with no cloud dependency — a complete pipeline from custom sensing through to a trained model, all inside a hard real-time budget.",
    approach:
      "A 16-sensor force-sensitive-resistor array with analog multiplexing and a 12-bit ADC sampling at 100 Hz. A hardware anti-aliasing filter removes high-frequency noise before sampling, because a noisy signal there means a model that learns noise later. FSRs are cheap and thin, but nonlinear, drift with temperature and vary unit to unit, so pressure is normalised per sensor.",
    solution:
      "Bare-metal C firmware completes one sample cycle inside a 10 ms window using DMA circular buffering and FIR filtering, chosen for stable, predictable phase behaviour. Rather than raw pressure, it computes biomechanical features — centre-of-pressure trajectory, load distribution, medial/lateral symmetry, and gait-phase segmentation. A quantised INT8 network deployed via TensorFlow Lite Micro classifies three gait classes, streaming to a companion dashboard over a custom BLE 5.0 GATT profile.",
    outcome:
      "As published by the author: over 1,500 gait samples across 50 subjects, classification in under 50 ms, and over 91% accuracy on held-out subjects. Evaluation used subject-independent test splits rather than random sample splits — the detail that separates a defensible result from a beautiful, meaningless accuracy.",
    stages: [
      { label: "16-Sensor FSR Array", detail: "Plantar pressure sampled through analog multiplexing." },
      { label: "Anti-Alias + ADC", detail: "Hardware filter ahead of a 12-bit ADC at 100 Hz." },
      { label: "DMA + FIR", detail: "Circular buffering and FIR filtering inside a 10 ms window." },
      { label: "Biomechanical Features", detail: "Centre of pressure, load distribution, symmetry, gait phase." },
      { label: "TFLite Micro", detail: "Quantised INT8 network classifies three gait classes." },
      { label: "BLE 5.0 GATT", detail: "Metrics streamed to a companion dashboard." },
    ],
  },
  {
    slug: "aeyes-assistive-ai",
    kind: "portfolio",
    title: "The AEyes Assistive AI",
    category: "Edge AI",
    summary:
      "Deploying conversational AI agents into physical hardware nodes, bringing voice interaction to an embedded device rather than a screen.",
    technology: ["Raspberry Pi 4", "LLM", "Voice AI"],
    challenge:
      "Conversational AI is usually met through a screen. Putting an agent into a physical hardware node means handling audio capture, the interaction loop and the compute budget on the device itself.",
    approach:
      "An assistive system built on Raspberry Pi 4 hardware, combining a language model with a voice interface so interaction happens by speech rather than through an app.",
    solution:
      "Conversational agents are deployed into physical hardware nodes, moving the interface away from a screen and into the environment the user is already in.",
    outcome:
      "Demonstrates how a general-purpose language model can be embedded into a dedicated assistive device.",
    stages: [
      { label: "Voice Capture", detail: "Speech captured at the hardware node." },
      { label: "Raspberry Pi 4", detail: "On-device compute hosts the interaction loop." },
      { label: "Language Model", detail: "A conversational agent interprets the request." },
      { label: "Spoken Response", detail: "Interaction completes by voice, not a screen." },
    ],
  },
];
