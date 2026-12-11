import type { StaticImageData } from "next/image";
import { founder } from "@/data/site";

export type LeadershipProfile = {
  id: string;
  name: string;
  designation: string;
  /** Concise 2-3 sentence introduction shown on the profile card. */
  bio: string;
  /**
   * Longer biography, rendered in the Engineering Vision section rather than
   * the card. Supplied verbatim by the person; never paraphrased or invented.
   */
  visionParagraphs?: string[];
  /** Stated philosophy, shown as a pull-quote. Only if explicitly approved. */
  philosophy?: string | null;
  /**
   * Technical focus areas. Every entry must appear in the person's own
   * supplied text -- these are extracted, never inferred or embellished.
   */
  focusAreas?: string[];
  /**
   * Portrait. Optional: when absent the card renders text-only, so a profile
   * can be published without a photograph. Restore by re-adding the asset and
   * the `photo`/`photoAlt` fields below.
   */
  photo?: StaticImageData;
  photoAlt?: string;
  /** Personal site, kept separate from company contact details. */
  portfolioUrl?: string | null;
  /** Rendered only when supplied, and only if genuinely attributable. */
  quote?: string | null;
};

/**
 * Verified leadership profiles.
 *
 * ⚠️ Every entry must be a real, confirmed person. Do NOT add placeholder or
 * illustrative executives to fill out the grid — the section is built to look
 * correct with a single profile, and a test asserts that no unverified
 * credentials reach the rendered output.
 *
 * The founder entry is derived from `founder` in data/site.ts so there is one
 * source of truth for the identity, the homepage leadership note and the
 * Organization JSON-LD. Adding a second confirmed executive is a one-entry
 * append here; the grid adapts automatically (see LeadershipSection).
 */
export const leadership: LeadershipProfile[] =
  founder.name && founder.designation
    ? [
        {
          id: "founder",
          name: founder.name,
          designation: founder.designation,
          // Verbatim opening paragraph of the biography supplied by the owner.
          bio:
            "Muhammad Shafqat Ashraf is the Founder and CEO of 360.Invo, where he " +
            "leads the company's vision of transforming complex ideas into meaningful " +
            "digital products, intelligent systems, and technology-driven solutions. " +
            "His approach to technology combines engineering principles, analytical " +
            "problem-solving, architectural thinking, and a strong understanding of how " +
            "digital innovation can address practical business challenges.",
          visionParagraphs: [
            "With a particular focus on the intersection of software engineering, " +
              "emerging technologies, intelligent automation, and connected digital " +
              "ecosystems, he believes that successful technology is built on more than " +
              "functionality alone. It requires thoughtful system architecture, " +
              "maintainable code, efficient performance, seamless user experiences, and " +
              "the ability to evolve as business requirements grow.",
            "Through 360.Invo, his vision is to bring together modern software " +
              "development, artificial intelligence, Internet of Things (IoT), embedded " +
              "intelligence, and contemporary digital engineering practices to explore " +
              "and develop solutions that are practical, scalable, and purpose-driven.",
            "His engineering philosophy emphasizes understanding problems before " +
              "selecting technologies, designing systems with long-term maintainability " +
              "in mind, and balancing technical sophistication with usability, " +
              "reliability, and measurable business value.",
            "As the founder of 360.Invo, he is focused on building a technology-oriented " +
              "organization where innovation is supported by disciplined engineering, " +
              "continuous learning, technical excellence, and a commitment to delivering " +
              "digital solutions that make a meaningful difference.",
          ],
          philosophy:
            "Think architecturally. Engineer intelligently. Build for scalability. " +
            "Innovate with purpose.",
          // Each term appears verbatim in the supplied biography above.
          focusAreas: [
            "Software Engineering",
            "System Architecture",
            "Artificial Intelligence",
            "Internet of Things (IoT)",
            "Embedded Intelligence",
            "Intelligent Automation",
            "Connected Digital Ecosystems",
            "Digital Engineering",
          ],
          // Portrait temporarily withdrawn at the owner's request.
          portfolioUrl: founder.portfolioUrl,
        },
      ]
    : [];
