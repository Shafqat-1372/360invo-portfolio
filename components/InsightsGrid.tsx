"use client";

import { useState, useMemo } from "react";
import BlogCard from "@/components/BlogCard";
import { blogPosts, type BlogPost } from "@/data/blog";
import { cn } from "@/lib/utils";

const categories = Array.from(new Set(blogPosts.map((p) => p.category))) as BlogPost["category"][];

export default function InsightsGrid() {
  const [filter, setFilter] = useState<BlogPost["category"] | "All">("All");

  const filtered = useMemo(
    () => (filter === "All" ? blogPosts : blogPosts.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
        {(["All", ...categories] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === cat
                ? "border-emerald bg-emerald-fill/10 text-emerald-bright"
                : "border-line-strong text-ink-muted hover:border-line-strong/80 hover:text-ink",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post, i) => (
          <BlogCard key={post.slug} post={post} index={i} />
        ))}
      </div>
    </div>
  );
}
