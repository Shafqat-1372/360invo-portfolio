import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";

/**
 * Builds per-route metadata with a canonical URL and page-specific Open Graph
 * tags.
 *
 * Without this every route inherited the root `openGraph` block, so sharing a
 * case study unfurled with the homepage copy, and no route declared a
 * canonical at all — leaving UTM-tagged and www/non-www variants free to
 * compete with each other in the index.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  /** Route path, e.g. "/about" or "/projects/foo". Use "/" for the homepage. */
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: "360.Invo",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
