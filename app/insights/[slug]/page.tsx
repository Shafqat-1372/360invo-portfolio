import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import CTASection from "@/components/CTASection";
import { blogPosts } from "@/data/blog";
import { getReadingTime } from "@/lib/reading-time";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${slug}`,
    type: "article",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-abyss pb-16 pt-36 lg:pb-20 lg:pt-44">
        <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.3]" aria-hidden="true" />
        <Container className="relative max-w-3xl">
          <Reveal>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-emerald-bright"
            >
              <ArrowLeft className="h-4 w-4" />
              All Insights
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <Eyebrow tone="teal" className="mt-8">
              {post.category}
            </Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display text-balance mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-6 flex items-center gap-2 text-xs text-ink-faint">
              <Clock className="h-3.5 w-3.5" />
              {getReadingTime(post)} min read
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative bg-abyss py-20 lg:py-28">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-10">
            {post.sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 0.05}>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 flex flex-col gap-4">
                  {section.paragraphs.map((p, pi) => (
                    <p key={pi} className="text-base leading-relaxed text-ink-muted lg:text-lg">
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          {related.length > 0 && (
            <div className="mt-20 border-t border-line pt-12">
              <span className="font-mono-label text-xs text-ink-faint">Related Reading</span>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/insights/${r.slug}`}
                    className="group rounded-2xl border border-line-strong bg-navy-elevated p-6 card-interactive"
                  >
                    <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{r.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      <CTASection />
    </>
  );
}
