export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  category:
    | "Embedded Systems"
    | "IoT"
    | "Edge AI"
    | "TinyML"
    | "Machine Learning"
    | "Product Engineering"
    | "Mobile Technology";
  title: string;
  excerpt: string;
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-tinyml-and-why-does-it-matter",
    category: "TinyML",
    title: "What Is TinyML and Why Does It Matter?",
    excerpt:
      "TinyML brings machine learning inference to microcontrollers with kilobytes of memory and milliwatts of power. Here is what that actually means in practice.",
    sections: [
      {
        heading: "Machine learning without a server",
        paragraphs: [
          "TinyML refers to running machine learning models directly on microcontrollers — the small, low-power chips found in sensors, wearables, and embedded products. Instead of sending data to a server or cloud service for analysis, the device itself makes the decision, using a fraction of the memory and power a typical ML deployment would require.",
          "This matters because most of the physical world is instrumented with small, constrained devices, not powerful computers. A coin-cell-powered sensor cannot stream continuous data to the cloud and still last months on a battery. TinyML makes it possible for that same sensor to interpret its own data locally.",
        ],
      },
      {
        heading: "What makes it different from typical ML",
        paragraphs: [
          "Conventional machine learning assumes access to significant compute, memory, and often a network connection. TinyML works within the opposite constraints: microcontrollers frequently have only a few hundred kilobytes of RAM, run at low clock speeds, and must operate for months or years on limited power.",
          "Achieving this requires model optimization techniques — quantization, pruning, and careful architecture selection — that shrink a model's footprint while preserving enough accuracy for the task at hand. The result is not a scaled-down cloud model; it is a model engineered specifically for the constraints of embedded hardware.",
        ],
      },
      {
        heading: "Where it fits",
        paragraphs: [
          "TinyML is well suited to narrow, well-defined tasks: recognizing a small set of keywords, detecting a specific gesture, flagging abnormal vibration patterns, or classifying simple sensor events. It is not a replacement for large-scale cloud AI — it is a complementary approach for the cases where intelligence needs to live at the very edge of the network, on the device itself.",
        ],
      },
    ],
  },
  {
    slug: "edge-ai-vs-cloud-ai",
    category: "Edge AI",
    title: "Edge AI vs Cloud AI",
    excerpt:
      "Both approaches run machine learning models — the difference is where inference happens, and that changes everything about latency, cost, and reliability.",
    sections: [
      {
        heading: "Two places to run the same model",
        paragraphs: [
          "Cloud AI sends data from a device to a remote server, where a model processes it and returns a result. Edge AI runs that same kind of inference locally, on or near the device that captured the data. Both approaches use trained machine learning models — the distinction is entirely about where the computation happens.",
        ],
      },
      {
        heading: "Why the difference matters",
        paragraphs: [
          "Cloud AI benefits from far greater compute capacity, which suits large, complex models and workloads that are not time-critical. But it depends on network connectivity, introduces round-trip latency, and requires transmitting raw data off the device — which can raise bandwidth costs and privacy considerations.",
          "Edge AI trades some model complexity for speed, reliability, and data locality. Because inference happens on-device, decisions can be made in milliseconds rather than waiting on a network round trip, and the system can continue operating even without a connection.",
        ],
      },
      {
        heading: "Choosing between them",
        paragraphs: [
          "The right choice depends on the constraints of the product: how time-sensitive the decision is, how much compute is available on-device, whether the environment has reliable connectivity, and what privacy requirements apply to the data. Many real-world systems use both — running fast, lightweight inference at the edge, while sending aggregated data to the cloud for deeper analysis over time.",
        ],
      },
    ],
  },
  {
    slug: "how-intelligent-iot-devices-work",
    category: "IoT",
    title: "How Intelligent IoT Devices Work",
    excerpt:
      "An intelligent IoT device is really a chain of engineering decisions — from the sensor that captures a signal to the application that puts it in front of a person.",
    sections: [
      {
        heading: "The chain behind a single reading",
        paragraphs: [
          "A connected device that reports a single temperature reading is the product of several layers working together: a sensor captures the physical signal, an embedded system reads and processes it, a connectivity layer transmits it, and — increasingly — some form of intelligence interprets what the data means before a person ever sees it.",
        ],
      },
      {
        heading: "Sensing and embedded processing",
        paragraphs: [
          "At the foundation is the sensor and the microcontroller that reads it. Firmware handles sampling, filtering, and power management — deciding how often to measure, how to conserve battery, and how to prepare data before it leaves the device.",
        ],
      },
      {
        heading: "Connectivity and the cloud",
        paragraphs: [
          "Depending on range, power budget, and data volume, a device might use BLE, Wi-Fi, cellular, or LoRa to communicate. Gateways often aggregate data from multiple devices before forwarding it to a cloud platform, where it is stored and made available for analysis or display.",
        ],
      },
      {
        heading: "Where intelligence enters",
        paragraphs: [
          "Intelligence can live at multiple points in this chain — on the device itself through Edge AI or TinyML, at the gateway, or in the cloud. What makes a device feel 'intelligent' to the end user is usually not one component, but the combination: sensing, connectivity, and interpretation working as a single, coherent system.",
        ],
      },
    ],
  },
  {
    slug: "designing-low-power-embedded-systems",
    category: "Embedded Systems",
    title: "Designing Low-Power Embedded Systems",
    excerpt:
      "Power efficiency in embedded design is not one decision — it is a set of trade-offs made across hardware, firmware, and system architecture.",
    sections: [
      {
        heading: "Power is a system-level problem",
        paragraphs: [
          "Low-power embedded design is rarely solved by a single component choice. It is the outcome of decisions made across the entire system: which microcontroller to use, how often it wakes up, how communication is scheduled, and how efficiently firmware manages each active cycle.",
        ],
      },
      {
        heading: "Sleep, wake, and duty cycling",
        paragraphs: [
          "Most battery-powered embedded devices spend the majority of their life in a low-power sleep state, waking briefly to sample a sensor, process data, or transmit a message. The design of this duty cycle — how long the device sleeps, what wakes it, and how quickly it can return to sleep — is often the single biggest factor in battery life.",
        ],
      },
      {
        heading: "Firmware discipline",
        paragraphs: [
          "Efficient firmware minimizes time spent in active states, uses interrupt-driven logic instead of polling where possible, and is deliberate about when radios and peripherals are powered on. Communication is typically one of the most power-intensive operations a device performs, so batching data and minimizing transmission frequency has an outsized impact.",
        ],
      },
      {
        heading: "Designing for the full lifecycle",
        paragraphs: [
          "Low-power design also has to account for real-world conditions — temperature variation, battery aging, and edge cases in connectivity — rather than just ideal bench conditions. The goal is a system that performs predictably over its intended lifetime, not just in a lab test.",
        ],
      },
    ],
  },
  {
    slug: "machine-learning-on-microcontrollers",
    category: "Machine Learning",
    title: "Machine Learning on Microcontrollers",
    excerpt:
      "Fitting a trained model onto a microcontroller means rethinking the model itself, not just compressing it after the fact.",
    sections: [
      {
        heading: "The constraint that shapes everything",
        paragraphs: [
          "Running machine learning on a microcontroller means working within kilobytes of RAM and flash storage, rather than the gigabytes typically available in cloud or desktop environments. This constraint shapes every stage of the process, from model architecture selection to how the final inference code is written.",
        ],
      },
      {
        heading: "Model optimization techniques",
        paragraphs: [
          "Quantization reduces the precision of a model's numeric weights, shrinking its size and often speeding up inference with minimal accuracy loss. Pruning removes redundant parts of a network. Architecture choice matters too — models designed from the outset for efficiency tend to perform better on constrained hardware than large models compressed after the fact.",
        ],
      },
      {
        heading: "From trained model to embedded code",
        paragraphs: [
          "Once a model is trained and optimized, it needs to be converted into a form that can run efficiently on the target microcontroller, integrated with the surrounding firmware that handles sensor input and system behavior. This integration step — connecting the model to real sensor data and real-time constraints — is where a theoretical model becomes a working embedded system.",
        ],
      },
    ],
  },
  {
    slug: "from-iot-prototype-to-production",
    category: "Product Engineering",
    title: "From IoT Prototype to Production",
    excerpt:
      "A working prototype and a production-ready product solve different problems. Here is what typically changes between the two.",
    sections: [
      {
        heading: "Prototypes prove feasibility, not readiness",
        paragraphs: [
          "A prototype is built to answer a specific question: does this sensor work for this use case, can this wireless range be achieved, is this concept technically viable? Prototypes are intentionally narrow, often built with development boards and simplified firmware, because their job is to validate an idea quickly.",
        ],
      },
      {
        heading: "What changes on the way to production",
        paragraphs: [
          "Moving to production usually means redesigning around manufacturability, cost, and reliability — replacing a development board with custom hardware sized for the product, hardening firmware against edge cases the prototype never encountered, and validating behavior across temperature, power, and connectivity conditions the prototype was never tested under.",
          "Security, over-the-air update capability, regulatory compliance, and long-term device management are also typically prototype afterthoughts that become first-class requirements in a production system.",
        ],
      },
      {
        heading: "Planning for the gap",
        paragraphs: [
          "The most common mistake in IoT product development is underestimating the distance between a working prototype and a production-ready product. Planning for this gap early — rather than treating production engineering as a late-stage formality — leads to a smoother, more predictable path to a shippable product.",
        ],
      },
    ],
  },
  {
    slug: "the-future-of-intelligent-edge-devices",
    category: "Edge AI",
    title: "The Future of Intelligent Edge Devices",
    excerpt:
      "As models become more efficient and hardware more capable, the boundary of what can run on-device continues to move.",
    sections: [
      {
        heading: "A moving boundary",
        paragraphs: [
          "The set of tasks that can run directly on a small, low-power device is not fixed — it expands as model optimization techniques improve and as microcontroller hardware becomes more capable per milliwatt. Tasks that once required a cloud connection are increasingly practical to run locally.",
        ],
      },
      {
        heading: "Why the direction matters",
        paragraphs: [
          "Pushing intelligence closer to the sensor reduces dependence on connectivity, lowers response latency, and keeps more data on the device rather than in transit. For products operating in remote locations, safety-critical contexts, or privacy-sensitive environments, this shift is not just a performance optimization — it changes what is possible to build at all.",
        ],
      },
      {
        heading: "What this means for product engineering",
        paragraphs: [
          "Designing for this future means treating on-device intelligence as a core architectural decision from the start, rather than an afterthought layered on top of a finished device. As the boundary keeps moving, systems designed with this flexibility in mind are better positioned to take advantage of it.",
        ],
      },
    ],
  },
];
