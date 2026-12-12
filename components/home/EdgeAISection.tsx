"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Gauge,
  Lock,
  BatteryFull,
  Timer,
  WifiOff,
} from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import { edgeAiFlow, edgeAiBenefits } from "@/data/architecture";

const benefitIcons = [Timer, Gauge, Lock, BatteryFull, Zap, WifiOff];

export default function EdgeAISection() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-navy py-24 lg:py-32">
      <div
        className="pointer-events-none absolute left-[-10%] top-1/3 h-[420px] w-[420px] rounded-full bg-emerald-fill/6 blur-[150px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <Reveal>
              <Eyebrow>Intelligence at the Edge</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-balance mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                Smarter decisions.
                <br /> Closer to the data.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted lg:text-lg">
                Edge AI and TinyML allow intelligence to move closer to the source of
                data — running directly on the device instead of waiting on a distant
                server.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {edgeAiBenefits.map((benefit, i) => {
                  const Icon = benefitIcons[i];
                  return (
                    <div
                      key={benefit}
                      className="flex flex-col gap-3 rounded-2xl border border-line-strong bg-navy-elevated p-4"
                    >
                      <Icon className="h-5 w-5 text-emerald-bright" strokeWidth={1.6} />
                      <span className="text-sm font-medium leading-tight text-ink">
                        {benefit}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line-strong bg-navy-elevated p-8 lg:p-10">
              <div className="relative flex flex-col">
                {edgeAiFlow.map((step, i) => {
                  const isLast = i === edgeAiFlow.length - 1;
                  return (
                    <div key={step.label} className="relative flex gap-5">
                      <div className="flex flex-col items-center">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald/50 bg-navy text-sm font-semibold text-emerald-bright">
                          {i + 1}
                        </div>
                        {!isLast && (
                          <div className="relative w-px flex-1 overflow-hidden bg-line-strong">
                            <motion.div
                              className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-emerald-bright to-transparent"
                              animate={{ y: ["-24px", "80px"] }}
                              transition={{
                                duration: 1.6,
                                repeat: Infinity,
                                ease: "linear",
                                delay: i * 0.3,
                              }}
                            />
                          </div>
                        )}
                      </div>
                      <div className={isLast ? "pb-0" : "pb-8"}>
                        <p className="pt-2 text-base font-semibold text-ink">{step.label}</p>
                        <p className="mt-1 max-w-sm text-sm leading-relaxed text-ink-muted">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
