"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import TechEcosystem from "@/components/TechEcosystem";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-abyss pb-24 pt-40 lg:pb-32 lg:pt-48">
      <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.2]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-[-15%] h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-blue/10 blur-[160px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Eyebrow tone="muted">Technology &amp; Product Engineering</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-balance mt-7 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-7xl"
          >
            Engineering Intelligent Solutions
            <br className="hidden sm:block" /> for a{" "}
            <span className="text-emerald-bright underline decoration-emerald/30 decoration-[3px] underline-offset-8">
              Connected World
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-ink-muted lg:text-lg"
          >
            We engineer embedded systems, IoT devices, mobile applications, Edge AI, and
            TinyML solutions that connect the physical and digital worlds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald px-7 py-3.5 text-sm font-semibold text-abyss transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink-faint hover:bg-white/[0.03]"
            >
              Explore Our Expertise
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-20 lg:mt-28"
        >
          <div className="pointer-events-none absolute -inset-x-8 -inset-y-10 rounded-[2rem] border border-line bg-navy/40 backdrop-blur-sm lg:-inset-x-12" />
          <div className="relative rounded-[2rem] px-4 py-10 lg:px-10 lg:py-12">
            <TechEcosystem />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
