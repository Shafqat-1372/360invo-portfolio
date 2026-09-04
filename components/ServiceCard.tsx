"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import ServiceVisual from "@/components/ServiceVisual";
import Reveal from "@/components/Reveal";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal delay={(index % 3) * 0.08}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line-strong bg-navy-elevated p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong/80 hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)] lg:p-8"
      >
        <div className="flex items-start justify-between">
          <span className="font-display text-4xl font-semibold text-ink-faint/40 transition-colors duration-200 group-hover:text-ink-faint/70">
            {service.number}
          </span>
          <div className="h-24 w-28 shrink-0 opacity-80 transition-opacity duration-300 group-hover:opacity-100">
            <ServiceVisual type={service.visual} />
          </div>
        </div>

        <h3 className="font-display mt-6 text-xl font-semibold tracking-tight text-ink lg:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted lg:text-base">
          {service.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {service.capabilities.slice(0, hovered ? service.capabilities.length : 4).map((cap) => (
            <span
              key={cap}
              className="font-mono-label rounded-full border border-line-strong px-2.5 py-1 text-[10px] font-medium text-ink-faint"
            >
              {cap}
            </span>
          ))}
          {!hovered && service.capabilities.length > 4 && (
            <span className="font-mono-label rounded-full px-2.5 py-1 text-[10px] font-medium text-emerald-bright">
              +{service.capabilities.length - 4} more
            </span>
          )}
        </div>

        <Link
          href={`/services#${service.slug}`}
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-emerald-bright"
        >
          Explore Service
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </Reveal>
  );
}
