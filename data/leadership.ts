import type { StaticImageData } from "next/image";
import founderPhoto from "@/public/founder.jpg";
import { founder } from "@/data/site";

export type LeadershipProfile = {
  id: string;
  name: string;
  designation: string;
  /** Short professional introduction. Never a fabricated biography. */
  bio: string;
  photo: StaticImageData;
  photoAlt: string;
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
          bio: founder.intro,
          photo: founderPhoto,
          photoAlt: `${founder.name}, ${founder.designation} of 360.Invo — portrait`,
          portfolioUrl: founder.portfolioUrl,
        },
      ]
    : [];
