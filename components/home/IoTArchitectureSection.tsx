"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { architectureLayers } from "@/data/architecture";
import { cn } from "@/lib/utils";

export default function IoTArchitectureSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative border-t border-line bg-abyss py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="System Architecture"
          title="How a Connected Product Comes Together"
          description="Hover or select a layer to see how data moves from a physical sensor to an intelligent, actionable insight."
        />

        <Reveal delay={0.15} className="mt-14 lg:mt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_1.1fr] lg:gap-14">
            <div className="relative">
              {architectureLayers.map((layer, i) => {
                const isActive = active === i;
                const isLast = i === architectureLayers.length - 1;
                return (
                  <button
                    key={layer.title}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group relative flex w-full gap-5 text-left"
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          "font-mono-label flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-xs transition-all duration-300",
                          isActive
                            ? "border-emerald bg-emerald/10 text-emerald-bright"
                            : "border-line-strong text-ink-faint group-hover:border-line-strong/80",
                        )}
                      >
                        {layer.number}
                      </span>
                      {!isLast && (
                        <span
                          className={cn(
                            "w-px flex-1 transition-colors duration-300",
                            isActive || active > i ? "bg-emerald/50" : "bg-line-strong",
                          )}
                        />
                      )}
                    </div>
                    <div className={cn("pb-8", isLast && "pb-0")}>
                      <p
                        className={cn(
                          "pt-2.5 text-lg font-semibold tracking-tight transition-colors duration-300",
                          isActive ? "text-ink" : "text-ink-muted group-hover:text-ink",
                        )}
                      >
                        {layer.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="relative rounded-3xl border border-line-strong bg-navy-elevated p-8 lg:sticky lg:top-32 lg:p-10">
              <span className="font-mono-label text-xs text-emerald-bright">
                Layer {architectureLayers[active].number}
              </span>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                  {architectureLayers[active].title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink-muted lg:text-lg">
                  {architectureLayers[active].description}
                </p>
              </motion.div>

              <div className="mt-8 flex gap-1.5" aria-hidden="true">
                {architectureLayers.map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors duration-300",
                      i === active ? "bg-emerald-bright" : "bg-line-strong",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
