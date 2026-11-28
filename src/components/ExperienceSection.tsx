"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, ChevronDown } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { OBSIDIAN_EASE, VIEWPORT_CONFIG } from "@/lib/motion";

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    EXPERIENCES[0]?.id ?? null
  );
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
            Career Timeline
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Professional Experience
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Select any internship card to inspect key engineering deliverables,
            technologies applied, and verified dates.
          </p>
        </div>
      </div>

      <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-gradient-to-b before:from-electric-500/70 before:via-electric-600/30 before:to-transparent md:before:block">
        {EXPERIENCES.map((exp, idx) => {
          const isExpanded = expandedId === exp.id;

          return (
            <motion.article
              key={exp.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: OBSIDIAN_EASE }}
              className={`obsidian-card relative rounded-3xl transition duration-300 md:ml-14 ${
                isExpanded
                  ? "border-electric-500/45 shadow-electric-glow"
                  : "hover:border-electric-500/30"
              }`}
            >
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className={`absolute -left-[46px] top-8 hidden h-5 w-5 items-center justify-center rounded-full border transition md:flex ${
                  isExpanded
                    ? "border-electric-500 bg-electric-600/30 shadow-electric-glow"
                    : "border-slate-600 bg-obsidian-950"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isExpanded ? "bg-electric-500" : "bg-slate-400"
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={() => toggleItem(exp.id)}
                aria-expanded={isExpanded}
                className="flex w-full items-start justify-between gap-4 p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 sm:p-7"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      {exp.role}
                    </h3>
                    <span className="text-slate-500">&mdash;</span>
                    <span className="inline-flex items-center gap-1.5 text-base font-medium text-electric-400">
                      <Briefcase className="h-4 w-4" />
                      {exp.company}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-electric-500" />
                      {exp.durationLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {exp.status}
                    </span>
                  </div>

                  <p className="pt-1 text-sm text-slate-300">{exp.summary}</p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-obsidian-950/80 text-slate-300 transition-transform duration-300 ${
                    isExpanded ? "rotate-180 border-electric-500/50 text-electric-400" : ""
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-slate-800/80 px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-electric-400">
                        Key Contributions
                      </p>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                        {exp.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-700/80 bg-obsidian-950/75 px-2.5 py-1 font-mono text-xs text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
