import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { getReadingTime } from "@/lib/reading-time";
import Reveal from "@/components/Reveal";

export default function BlogCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08}>
      <Link
        href={`/insights/${post.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-line-strong bg-navy-elevated p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong/80 hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)] lg:p-8"
      >
        <span className="font-mono-label text-xs text-teal">{post.category}</span>
        <h3 className="font-display mt-4 text-xl font-semibold leading-snug tracking-tight text-ink lg:text-2xl">
          {post.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted lg:text-base">
          {post.excerpt}
        </p>
        <div className="mt-7 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-faint">
            <Clock className="h-3.5 w-3.5" />
            {getReadingTime(post)} min read
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-emerald-bright">
            Read Article
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
