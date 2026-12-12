export type ProjectCategory =
  | "Embedded Product"
  | "IoT Device"
  | "Edge AI"
  | "TinyML"
  | "Mobile IoT"
  | "Smart Sensors"
  | "Connected Products"
  | "Prototype Engineering";

/** One stage in a project's signal/data pipeline, rendered as a diagram. */
export type ProjectStage = {
  label: string;
  detail: string;
};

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
  /**
   * The technical pipeline, stage by stage. Describes the structure of the
   * system — not performance figures, which are only stated where the source
   * material states them.
   */
  stages: ProjectStage[];
};

/**
 * Delivered engineering work.
 *
 * Content is drawn from the owner's published portfolio and technical
 * write-ups. Figures that appear are his own published results, reproduced as
 * stated. No client names, deployment claims or hardware specifications are
 * fabricated here, and none should be added without verification.
 */
export const projects: Project[] = [
  {
    slug: "real-time-edge-ai-vibration-anomaly-detection",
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
