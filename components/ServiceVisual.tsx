"use client";

import { motion } from "framer-motion";
import type { Service } from "@/data/services";

const chipPins = Array.from({ length: 6 });

function EmbeddedVisual() {
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
      <rect x="1" y="1" width="198" height="138" rx="12" fill="none" stroke="var(--color-line)" />
      {[20, 45, 70, 95, 120, 145, 170].map((x) => (
        <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="140" stroke="var(--color-line)" strokeWidth="0.5" />
      ))}
      <g>
        <rect x="70" y="45" width="60" height="50" rx="4" fill="var(--color-navy-soft)" stroke="var(--color-emerald)" strokeWidth="1.2" />
        {chipPins.map((_, i) => (
          <g key={i}>
            <line x1={78 + i * 9} y1="45" x2={78 + i * 9} y2="34" stroke="var(--color-emerald)" strokeWidth="1.2" />
            <line x1={78 + i * 9} y1="95" x2={78 + i * 9} y2="106" stroke="var(--color-emerald)" strokeWidth="1.2" />
          </g>
        ))}
        <line x1="70" y1="60" x2="46" y2="60" stroke="var(--color-teal)" strokeWidth="1.2" />
        <line x1="70" y1="80" x2="46" y2="80" stroke="var(--color-teal)" strokeWidth="1.2" />
        <line x1="130" y1="60" x2="154" y2="60" stroke="var(--color-teal)" strokeWidth="1.2" />
        <circle cx="46" cy="60" r="3" fill="var(--color-teal)" />
        <circle cx="46" cy="80" r="3" fill="var(--color-teal)" />
        <circle cx="154" cy="60" r="3" fill="var(--color-teal)" />
      </g>
      <motion.circle
        r="2.4"
        fill="var(--color-emerald-bright)"
        initial={{ cx: 46, cy: 60 }}
        animate={{ cx: [46, 70, 130, 154], cy: [60, 60, 60, 60] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}

function IoTVisual() {
  const nodes = [
    { x: 40, y: 30 },
    { x: 160, y: 25 },
    { x: 30, y: 105 },
    { x: 165, y: 110 },
  ];
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
      {nodes.map((n, i) => (
        <line key={i} x1={100} y1={70} x2={n.x} y2={n.y} stroke="var(--color-line-strong)" strokeWidth="0.8" strokeDasharray="3 4" />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="10" fill="var(--color-navy-soft)" stroke="var(--color-teal)" strokeWidth="1.1" />
          <circle cx={n.x} cy={n.y} r="3" fill="var(--color-teal)" />
        </g>
      ))}
      <circle cx="100" cy="70" r="18" fill="var(--color-emerald)" fillOpacity="0.12" stroke="var(--color-emerald)" strokeWidth="1.3" />
      <circle cx="100" cy="70" r="6" fill="var(--color-emerald-bright)" />
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          r="2"
          fill="var(--color-emerald-bright)"
          initial={{ cx: 100, cy: 70, opacity: 1 }}
          animate={{ cx: [100, n.x], cy: [70, n.y], opacity: [1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: i * 0.4 }}
        />
      ))}
    </svg>
  );
}

function MobileVisual() {
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
      <rect x="72" y="8" width="56" height="124" rx="10" fill="var(--color-navy-soft)" stroke="var(--color-line-strong)" strokeWidth="1.2" />
      <rect x="78" y="20" width="44" height="76" rx="2" fill="var(--color-navy)" stroke="var(--color-line)" strokeWidth="0.6" />
      <rect x="82" y="26" width="36" height="6" rx="2" fill="var(--color-emerald)" fillOpacity="0.3" />
      <rect x="82" y="38" width="36" height="18" rx="2" fill="var(--color-navy-soft)" stroke="var(--color-teal)" strokeWidth="0.7" />
      <motion.path
        d="M84 52 L92 44 L98 49 L106 40 L116 46"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="1.3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      />
      <rect x="82" y="62" width="16" height="16" rx="2" fill="var(--color-navy-soft)" stroke="var(--color-line-strong)" strokeWidth="0.6" />
      <rect x="102" y="62" width="16" height="16" rx="2" fill="var(--color-navy-soft)" stroke="var(--color-line-strong)" strokeWidth="0.6" />
      <circle cx="90" cy="70" r="3" fill="var(--color-emerald-bright)" />
      <circle cx="110" cy="70" r="3" fill="var(--color-teal)" />
      <rect x="82" y="84" width="36" height="8" rx="2" fill="var(--color-navy-soft)" stroke="var(--color-line)" strokeWidth="0.5" />
      <circle cx="100" cy="112" r="6" fill="none" stroke="var(--color-line-strong)" strokeWidth="1" />
    </svg>
  );
}

function EdgeAIVisual() {
  const points = [
    [100, 30], [140, 50], [140, 90], [100, 110], [60, 90], [60, 50],
  ];
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
      <rect x="72" y="52" width="56" height="36" rx="4" fill="var(--color-navy-soft)" stroke="var(--color-emerald)" strokeWidth="1.2" />
      {points.map(([x, y], i) => (
        <line key={i} x1={100} y1={70} x2={x} y2={y} stroke="var(--color-line-strong)" strokeWidth="0.7" />
      ))}
      {points.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="4"
          fill="var(--color-teal)"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
        />
      ))}
      <circle cx="100" cy="70" r="5" fill="var(--color-emerald-bright)" />
    </svg>
  );
}

function TinyMLVisual() {
  const steps = [
    { x: 24, label: "S" },
    { x: 68, label: "M" },
    { x: 112, label: "ML" },
    { x: 156, label: "D" },
  ];
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
      <line x1="24" y1="70" x2="176" y2="70" stroke="var(--color-line-strong)" strokeWidth="0.8" />
      {steps.map((s, i) => (
        <g key={i}>
          <rect x={s.x - 16} y={54} width="32" height="32" rx="6" fill="var(--color-navy-soft)" stroke={i === 2 ? "var(--color-emerald)" : "var(--color-line-strong)"} strokeWidth="1.1" />
          <text x={s.x} y={74} textAnchor="middle" fontSize="10" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)">
            {s.label}
          </text>
        </g>
      ))}
      <motion.circle
        r="2.6"
        fill="var(--color-emerald-bright)"
        initial={{ cx: 24 }}
        animate={{ cx: [24, 68, 112, 156] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
        cy={70}
      />
    </svg>
  );
}

function PrototypingVisual() {
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
      <circle cx="36" cy="70" r="16" fill="none" stroke="var(--color-line-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x="84" y="54" width="32" height="32" rx="6" fill="var(--color-navy-soft)" stroke="var(--color-teal)" strokeWidth="1.2" />
      <rect x="148" y="50" width="36" height="40" rx="8" fill="var(--color-navy-soft)" stroke="var(--color-emerald)" strokeWidth="1.3" />
      <path d="M52 70 L84 70" stroke="var(--color-line-strong)" strokeWidth="1" markerEnd="url(#arrow)" />
      <path d="M116 70 L148 70" stroke="var(--color-line-strong)" strokeWidth="1" markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="var(--color-ink-faint)" />
        </marker>
      </defs>
      <circle cx="166" cy="70" r="4" fill="var(--color-emerald-bright)" />
    </svg>
  );
}

const visuals: Record<Service["visual"], () => React.ReactElement> = {
  embedded: EmbeddedVisual,
  iot: IoTVisual,
  mobile: MobileVisual,
  edgeai: EdgeAIVisual,
  tinyml: TinyMLVisual,
  prototyping: PrototypingVisual,
};

export default function ServiceVisual({ type }: { type: Service["visual"] }) {
  const Visual = visuals[type];
  return <Visual />;
}
