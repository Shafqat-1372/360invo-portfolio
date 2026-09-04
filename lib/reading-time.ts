import type { BlogPost } from "@/data/blog";

export function getReadingTime(post: BlogPost): number {
  const words = post.sections
    .flatMap((s) => [s.heading, ...s.paragraphs])
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
