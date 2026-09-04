"use client";

import { motion } from "framer-motion";
import { Radar, Link2, BrainCircuit, Zap } from "lucide-react";
import { signatureFlow } from "@/data/architecture";
import { cn } from "@/lib/utils";

const icons = [Radar, Link2, BrainCircuit, Zap];

export default function SignatureFlow({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-4">
        {signatureFlow.map((step, i) => {
          const Icon = icons[i];
          return (
            <div key={step.label} className="group relative flex flex-col items-center text-center">
              {i < signatureFlow.length - 1 && (
                <div
                  className="pointer-events-none absolute left-[calc(50%+34px)] top-8 hidden h-px w-[calc(100%-68px)] overflow-hidden sm:block"
                  aria-hidden="true"
                >
                  <div className="h-full w-full bg-line-strong" />
                  <motion.div
                    className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-transparent via-emerald-bright to-transparent"
                    animate={{ x: ["-24px", "calc(100% + 24px)"] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                  />
                </div>
              )}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-line-strong bg-navy-elevated transition-colors duration-300 group-hover:border-emerald">
                <Icon className="h-6 w-6 text-emerald-bright" strokeWidth={1.6} />
                <span className="font-mono-label absolute -top-2.5 -left-2.5 flex h-5 w-5 items-center justify-center rounded-full border border-line-strong bg-navy text-[9px] text-ink-faint">
                  {i + 1}
                </span>
              </div>
              <p className="font-display mt-5 text-base font-semibold tracking-tight text-ink sm:text-lg">
                {step.label}
              </p>
              <p className="mt-2 max-w-[13rem] text-sm leading-relaxed text-ink-muted">
                {step.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
