"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Waves,
  Cpu,
  CircuitBoard,
  Wifi,
  BrainCircuit,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { ecosystemNodes, type EcosystemNode } from "@/data/ecosystem";
import { cn } from "@/lib/utils";

const icons: Record<EcosystemNode["icon"], LucideIcon> = {
  sensor: Waves,
  mcu: Cpu,
  embedded: CircuitBoard,
  connectivity: Wifi,
  edgeai: BrainCircuit,
  mobile: Smartphone,
  product: Sparkles,
};

export default function TechEcosystem() {
  const [active, setActive] = useState<number | null>(null);
  const count = ecosystemNodes.length;

  return (
    <div className="relative">
      {/* Desktop / tablet: horizontal engineered chain */}
      <div className="relative hidden lg:block">
        <div className="relative h-[188px] w-full">
          <svg
            className="absolute inset-0 h-full w-full overflow-visible"
            viewBox={`0 0 ${count * 100} 100`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1={7}
              y1={50}
              x2={count * 100 - 7}
              y2={50}
              stroke="var(--color-line-strong)"
              strokeWidth={0.6}
              vectorEffect="non-scaling-stroke"
            />
            <motion.line
              x1={7}
              y1={50}
              x2={count * 100 - 7}
              y2={50}
              stroke="url(#flowGradient)"
              strokeWidth={0.8}
              strokeDasharray="3 5"
              vectorEffect="non-scaling-stroke"
              animate={{ strokeDashoffset: [0, -16] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
            <defs>
              <linearGradient id="flowGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--color-emerald)" />
                <stop offset="50%" stopColor="var(--color-teal)" />
                <stop offset="100%" stopColor="var(--color-emerald)" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative flex h-full items-center justify-between">
            {ecosystemNodes.map((node, i) => {
              const Icon = icons[node.icon];
              const isActive = active === i;
              return (
                <div key={node.id} className="relative flex flex-1 flex-col items-center">
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-[calc(100%+14px)] z-20 w-44 rounded-xl border border-line-strong bg-navy-elevated p-3 text-center shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)]"
                        role="tooltip"
                      >
                        <p className="text-xs leading-relaxed text-ink-muted">{node.detail}</p>
                        <span className="absolute left-1/2 top-full h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-line-strong bg-navy-elevated" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    aria-describedby={`node-${node.id}`}
                    className={cn(
                      "relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-200",
                      isActive
                        ? "border-emerald/60 bg-emerald/[0.06] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)]"
                        : "border-line-strong bg-navy-elevated hover:border-line-strong/80 hover:bg-navy-soft",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-6 w-6 transition-colors duration-200",
                        isActive ? "text-emerald-bright" : "text-ink-muted",
                      )}
                      strokeWidth={1.6}
                    />
                  </button>

                  <span
                    id={`node-${node.id}`}
                    className="mt-4 max-w-[6.5rem] text-center text-[11px] font-medium leading-tight text-ink-faint"
                  >
                    {node.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile / tablet: simplified vertical flow */}
      <div className="relative flex flex-col gap-0 lg:hidden">
        {ecosystemNodes.map((node, i) => {
          const Icon = icons[node.icon];
          const isLast = i === ecosystemNodes.length - 1;
          return (
            <div key={node.id} className="relative flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-navy-elevated">
                  <Icon className="h-5 w-5 text-ink-muted" strokeWidth={1.6} />
                </div>
                {!isLast && <span className="w-px flex-1 bg-line-strong" aria-hidden="true" />}
              </div>
              <div className={cn("pb-8", isLast && "pb-0")}>
                <p className="pt-2.5 text-sm font-semibold text-ink">{node.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{node.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
