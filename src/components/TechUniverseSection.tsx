"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cpu, FolderGit2, Layers, Sparkles, Wrench } from "lucide-react";
import { OBSIDIAN_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import {
  DomainId,
  TECH_DOMAINS,
  TECH_ECOSYSTEM_CENTER,
  TechDomain,
  TechNodeItem,
} from "@/data/tech-universe";

const DOMAIN_ICONS: Record<DomainId, typeof Layers> = {
  fullstack: Layers,
  aiml: Cpu,
  genai: Sparkles,
  tools: Wrench,
};

const CENTER_POS = { x: 300, y: 230 };

export default function TechUniverseSection() {
  const [selectedDomainId, setSelectedDomainId] = useState<DomainId>("fullstack");
  const [selectedTechId, setSelectedTechId] = useState<string>(
    TECH_DOMAINS[0].technologies[0].id
  );
  const [hoveredDomainId, setHoveredDomainId] = useState<DomainId | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeDomain: TechDomain =
    TECH_DOMAINS.find((d) => d.id === selectedDomainId) ?? TECH_DOMAINS[0];

  const activeTech: TechNodeItem =
    activeDomain.technologies.find((t) => t.id === selectedTechId) ??
    activeDomain.technologies[0];

  const handleSelectDomain = (domain: TechDomain) => {
    setSelectedDomainId(domain.id);
    setSelectedTechId(domain.technologies[0].id);
  };

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
            Interactive Technology Universe
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering Ecosystem
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Select any domain or technology node to inspect how each tool is applied across
            production internships, full-stack platforms, and AI/ML builds.
          </p>
        </div>

        {/* Accessible Domain Selector Tabs */}
        <div
          role="tablist"
          aria-label="Engineering domains"
          className="flex flex-wrap gap-2"
        >
          {TECH_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id];
            const isSelected = domain.id === selectedDomainId;
            return (
              <button
                key={domain.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleSelectDomain(domain)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 ${
                  isSelected
                    ? "border border-electric-500 bg-electric-600/25 text-white shadow-electric-glow"
                    : "border border-slate-700/80 bg-obsidian-900/75 text-slate-300 hover:border-electric-500/40 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-electric-400" />
                {domain.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Constellation + Inspector */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.45, ease: OBSIDIAN_EASE }}
        className="grid gap-6 lg:grid-cols-12"
      >
        {/* Left: Interactive Orbital Node Map (Desktop / Tablet) */}
        <div className="obsidian-card relative hidden overflow-hidden rounded-3xl p-4 md:block lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,210,255,0.12),transparent_65%)]"
          />

          <div className="relative mx-auto aspect-[600/460] w-full max-w-[620px]">
            <svg
              viewBox="0 0 600 460"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Concentric Orbital Rings */}
              <circle
                cx={CENTER_POS.x}
                cy={CENTER_POS.y}
                r={105}
                fill="none"
                stroke="rgba(56, 189, 248, 0.14)"
                strokeDasharray="4 6"
              />
              <circle
                cx={CENTER_POS.x}
                cy={CENTER_POS.y}
                r={195}
                fill="none"
                stroke="rgba(37, 99, 235, 0.16)"
              />

              {/* Connection Lines from Central Node to 4 Domain Nodes */}
              {TECH_DOMAINS.map((domain) => {
                const isActive =
                  domain.id === selectedDomainId || domain.id === hoveredDomainId;
                return (
                  <g key={domain.id}>
                    <line
                      x1={CENTER_POS.x}
                      y1={CENTER_POS.y}
                      x2={domain.position.x}
                      y2={domain.position.y}
                      stroke={
                        isActive ? "rgba(0, 210, 255, 0.75)" : "rgba(56, 189, 248, 0.2)"
                      }
                      strokeWidth={isActive ? 2.4 : 1.2}
                      strokeDasharray={isActive ? undefined : "5 5"}
                    />
                    {isActive && !prefersReducedMotion && (
                      <motion.circle
                        r={3.5}
                        fill="#00d2ff"
                        initial={{ cx: CENTER_POS.x, cy: CENTER_POS.y, opacity: 0.9 }}
                        animate={{
                          cx: [CENTER_POS.x, domain.position.x],
                          cy: [CENTER_POS.y, domain.position.y],
                          opacity: [0.2, 1, 0.2],
                        }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Central Ecosystem Node */}
            <div
              style={{ left: "50%", top: "50%" }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { boxShadow: ["0 0 18px rgba(0,210,255,0.2)", "0 0 34px rgba(0,210,255,0.45)", "0 0 18px rgba(0,210,255,0.2)"] }
                }
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-32 w-32 flex-col items-center justify-center rounded-full border border-electric-500/60 bg-obsidian-950/95 p-3 text-center backdrop-blur-xl"
              >
                <span className="font-display text-xs font-bold tracking-wider text-white">
                  {TECH_ECOSYSTEM_CENTER.title}
                </span>
                <span className="mt-1 font-mono text-[9px] leading-tight tracking-widest text-electric-400">
                  {TECH_ECOSYSTEM_CENTER.subtitle}
                </span>
              </motion.div>
            </div>

            {/* 4 Connected Domain Satellite Nodes */}
            {TECH_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id];
              const isSelected = domain.id === selectedDomainId;
              const leftPct = `${(domain.position.x / 600) * 100}%`;
              const topPct = `${(domain.position.y / 460) * 100}%`;

              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => handleSelectDomain(domain)}
                  onMouseEnter={() => setHoveredDomainId(domain.id)}
                  onMouseLeave={() => setHoveredDomainId(null)}
                  style={{ left: leftPct, top: topPct }}
                  className={`absolute z-10 flex w-40 -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border px-3 py-2.5 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 ${
                    isSelected
                      ? "border-electric-500 bg-obsidian-900/95 shadow-electric-glow"
                      : "border-slate-700/80 bg-obsidian-950/90 hover:border-electric-400/60"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon
                      className={`h-4 w-4 ${
                        isSelected ? "text-electric-400" : "text-slate-400"
                      }`}
                    />
                    <span className="font-display text-xs font-bold tracking-wide text-white">
                      {domain.label}
                    </span>
                  </div>
                  <span className="mt-1 font-mono text-[10px] text-slate-400">
                    {domain.technologies.length} nodes
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right (and full-width on Mobile): Active Domain Nodes & Technology Inspector */}
        <div className="obsidian-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-electric-400">
                {activeDomain.label}
              </span>
              <span className="rounded-full border border-slate-700 bg-obsidian-950/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                {activeDomain.technologies.length} Technologies
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {activeDomain.tagline}
            </p>

            {/* Clickable / Hoverable Technology Nodes */}
            <div className="mt-5 flex flex-wrap gap-2">
              {activeDomain.technologies.map((tech) => {
                const isTechActive = tech.id === activeTech.id;
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => setSelectedTechId(tech.id)}
                    onMouseEnter={() => setSelectedTechId(tech.id)}
                    className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 ${
                      isTechActive
                        ? "border-electric-500 bg-electric-600/25 text-white shadow-electric-glow"
                        : "border-slate-700/80 bg-obsidian-950/75 text-slate-300 hover:border-electric-400/50 hover:text-white"
                    }`}
                  >
                    {tech.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expanded Technology Detail Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTech.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6 rounded-2xl border border-electric-500/25 bg-obsidian-950/80 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  {activeTech.name}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-electric-400">
                  {activeDomain.shortLabel}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {activeTech.description}
              </p>

              <div className="mt-4 border-t border-slate-800/80 pt-3.5">
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <FolderGit2 className="h-3.5 w-3.5 text-electric-400" />
                  Applied In Projects &amp; Internships
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeTech.appliedIn.map((ref) => (
                    <span
                      key={ref}
                      className="rounded-md border border-slate-700/80 bg-obsidian-900/90 px-2.5 py-1 text-[11px] font-medium text-sky-200"
                    >
                      {ref}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
