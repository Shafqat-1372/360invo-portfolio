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

function SoftwareVisual() {
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
      {/* client surface */}
      <rect x="14" y="26" width="58" height="42" rx="4" fill="var(--color-navy-soft)" stroke="var(--color-line-strong)" strokeWidth="1.1" />
      <rect x="20" y="33" width="26" height="3.5" rx="1.5" fill="var(--color-emerald)" fillOpacity="0.45" />
      <rect x="20" y="41" width="40" height="2.5" rx="1.2" fill="var(--color-line-strong)" />
      <rect x="20" y="47" width="34" height="2.5" rx="1.2" fill="var(--color-line-strong)" />
      <rect x="20" y="55" width="18" height="7" rx="2" fill="var(--color-emerald)" fillOpacity="0.25" stroke="var(--color-emerald)" strokeWidth="0.6" />

      {/* API layer */}
      <rect x="86" y="46" width="30" height="30" rx="4" fill="var(--color-navy)" stroke="var(--color-teal)" strokeWidth="1" />
      <text x="101" y="64" textAnchor="middle" fill="var(--color-teal)" fontSize="9" fontFamily="monospace">API</text>

      {/* services */}
      <rect x="130" y="18" width="52" height="24" rx="4" fill="var(--color-navy-soft)" stroke="var(--color-line-strong)" strokeWidth="0.9" />
      <rect x="130" y="52" width="52" height="24" rx="4" fill="var(--color-navy-soft)" stroke="var(--color-line-strong)" strokeWidth="0.9" />
      <rect x="130" y="86" width="52" height="24" rx="4" fill="var(--color-navy-soft)" stroke="var(--color-line-strong)" strokeWidth="0.9" />
      <circle cx="140" cy="30" r="3" fill="var(--color-emerald-bright)" />
      <circle cx="140" cy="64" r="3" fill="var(--color-teal)" />
      <circle cx="140" cy="98" r="3" fill="var(--color-emerald)" />

      {/* request flow */}
      <path d="M72 50 L86 58" stroke="var(--color-line-strong)" strokeWidth="0.9" />
      <path d="M116 58 L130 30 M116 60 L130 64 M116 62 L130 98" stroke="var(--color-line-strong)" strokeWidth="0.8" />
      <motion.circle
        r="2.4"
        fill="var(--color-emerald-bright)"
        initial={{ cx: 72, cy: 50, opacity: 0 }}
        animate={{ cx: [72, 101, 140], cy: [50, 60, 64], opacity: [0, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function AIMLVisual() {
  const input = [34, 58, 82, 106];
  const hidden = [40, 70, 100];
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden="true">
      {/* connections */}
      {input.map((y, i) =>
        hidden.map((hy, j) => (
          <line
            key={`a${i}-${j}`}
            x1={48} y1={y} x2={100} y2={hy}
            stroke="var(--color-line-strong)" strokeWidth="0.5"
          />
        )),
      )}
      {hidden.map((hy, j) => (
        <line key={`b${j}`} x1={100} y1={hy} x2={152} y2={70} stroke="var(--color-line-strong)" strokeWidth="0.5" />
      ))}

      {/* input layer */}
      {input.map((y, i) => (
        <circle key={`i${i}`} cx={48} cy={y} r={5} fill="var(--color-navy-soft)" stroke="var(--color-teal)" strokeWidth="0.9" />
      ))}

      {/* hidden layer — pulses to suggest inference, not decoration */}
      {hidden.map((y, j) => (
        <motion.circle
          key={`h${j}`}
          cx={100} cy={y} r={6}
          fill="var(--color-navy)" stroke="var(--color-emerald)" strokeWidth="1"
          initial={{ opacity: 0.55 }}
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2, repeat: Infinity, delay: j * 0.35, ease: "easeInOut" }}
        />
      ))}

      {/* output */}
      <circle cx={152} cy={70} r={8} fill="var(--color-navy)" stroke="var(--color-emerald-bright)" strokeWidth="1.3" />
      <circle cx={152} cy={70} r={3} fill="var(--color-emerald-bright)" />

      <rect x="26" y="112" width="44" height="12" rx="3" fill="var(--color-navy-soft)" stroke="var(--color-line)" strokeWidth="0.6" />
      <text x="48" y="120.5" textAnchor="middle" fill="var(--color-ink-faint)" fontSize="7" fontFamily="monospace">DATA</text>
      <rect x="130" y="112" width="44" height="12" rx="3" fill="var(--color-navy-soft)" stroke="var(--color-line)" strokeWidth="0.6" />
      <text x="152" y="120.5" textAnchor="middle" fill="var(--color-ink-faint)" fontSize="7" fontFamily="monospace">DECISION</text>
    </svg>
  );
}

const visuals: Record<Service["visual"], () => React.ReactElement> = {
  embedded: EmbeddedVisual,
  iot: IoTVisual,
  software: SoftwareVisual,
  mobile: MobileVisual,
  aiml: AIMLVisual,
  edgeai: EdgeAIVisual,
  prototyping: PrototypingVisual,
};

export default function ServiceVisual({ type }: { type: Service["visual"] }) {
  const Visual = visuals[type];
  return <Visual />;
}
