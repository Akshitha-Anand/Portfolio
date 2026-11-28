"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { OBSIDIAN_EASE, VIEWPORT_CONFIG } from "@/lib/motion";

const DEVELOPMENT_STACK = [
  "React",
  "React Native",
  "Java",
  "Python",
  "JavaScript",
  "HTML",
  "CSS",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "FastAPI",
];

const INTELLIGENCE_TOOLS = [
  "Machine Learning",
  "Generative AI",
  "Prompt Engineering",
  "REST APIs",
  "Power BI",
  "Git",
  "GitHub",
  "Figma",
  "Postman",
  "Expo Go",
];

interface TickerStripProps {
  label: string;
  items: string[];
  direction: "left" | "right";
  accent?: "electric" | "slate";
}

function TickerStrip({
  label,
  items,
  direction,
  accent = "electric",
}: TickerStripProps) {
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
          {label}
        </p>
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className={`rounded-xl border px-3.5 py-1.5 font-mono text-xs ${
                accent === "electric"
                  ? "border-electric-500/25 bg-obsidian-900/80 text-sky-200"
                  : "border-slate-700/80 bg-obsidian-900/80 text-slate-300"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const duplicated = [...items, ...items];

  return (
    <div
      className="marquee-pause-target relative overflow-hidden py-1"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
          {label}
        </span>
        {paused && (
          <span className="font-mono text-[10px] text-electric-400">Paused</span>
        )}
      </div>

      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-obsidian-950/90 to-transparent sm:w-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-obsidian-950/90 to-transparent sm:w-14"
      />

      <div
        className={`flex w-max gap-3 will-change-transform ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {duplicated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className={`shrink-0 rounded-xl border px-4 py-2 font-mono text-xs transition-colors ${
              accent === "electric"
                ? "border-electric-500/25 bg-obsidian-900/85 text-sky-200 hover:border-electric-500/60"
                : "border-slate-700/80 bg-obsidian-900/85 text-slate-300 hover:border-electric-400/50"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function DualTechTicker() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Core Technology Stack"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.45, ease: OBSIDIAN_EASE }}
      className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-5"
    >
      <div className="obsidian-card space-y-5 rounded-2xl p-5 sm:p-6">
        <TickerStrip
          label="Development"
          items={DEVELOPMENT_STACK}
          direction="left"
          accent="electric"
        />
        <TickerStrip
          label="Intelligence & Tools"
          items={INTELLIGENCE_TOOLS}
          direction="right"
          accent="slate"
        />
      </div>
    </motion.section>
  );
}
