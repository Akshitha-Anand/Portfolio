"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { OBSIDIAN_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  ImageIcon,
  Layers,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/projects";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Enterprise / Internship",
  "Full-Stack",
  "AI / ML",
  "Mobile / Campus",
];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectItem["category"]>(
    "All"
  );
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
            Selected Engineering Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects &amp; Case Studies
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Production internship contributions, full-stack platforms, and AI/ML
            applications. Detailed screenshots and repository links are being added as
            each case study is finalized.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 ${
                  isActive
                    ? "border border-electric-500 bg-electric-600/25 text-white shadow-electric-glow"
                    : "border border-slate-700/80 bg-obsidian-900/70 text-slate-300 hover:border-electric-500/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Large Alternating Project Cards */}
      <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
        <AnimatePresence mode="popLayout">
        {filteredProjects.map((project, index) => {
          const isReversed = index % 2 === 1;

          return (
            <motion.article
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.4, ease: OBSIDIAN_EASE }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className="obsidian-card group overflow-hidden rounded-3xl p-6 transition duration-300 hover:border-electric-500/40 hover:shadow-electric-glow sm:p-8"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                {/* Visual / Screenshot Slot */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {project.screenshot ? (
                    <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-obsidian-950">
                      <img
                        src={project.screenshot}
                        alt={`${project.title} screenshot`}
                        className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="relative flex aspect-[16/10] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-electric-500/30 bg-obsidian-950/85 p-6 text-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(0,210,255,0.12),transparent_70%)]"
                      />
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric-500/30 bg-electric-600/15 text-electric-400">
                        <ImageIcon className="h-5 w-5" />
                      </span>
                      <p className="mt-3 font-display text-sm font-semibold text-white">
                        {project.title} — Media Slot
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        Screenshot awaiting upload in src/data/projects.ts
                      </p>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div
                  className={`flex flex-col justify-between lg:col-span-7 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-electric-400">
                          <Layers className="h-3.5 w-3.5" />
                          {project.category}
                        </span>
                        {project.contextLabel && (
                          <span className="rounded-md border border-slate-700/80 bg-obsidian-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                            {project.contextLabel}
                          </span>
                        )}
                      </div>

                      {project.status === "in-progress" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-0.5 text-xs font-medium text-amber-300">
                          <Clock className="h-3 w-3" />
                          Ongoing
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-medium text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Completed
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-electric-400">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.summary}
                    </p>

                    {project.caseStudy?.contributions &&
                      project.caseStudy.contributions.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {project.caseStudy.contributions.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-700/80 bg-obsidian-950/75 px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-electric-500/40 bg-electric-600/20 px-4 py-2 text-xs font-semibold text-electric-300 transition hover:bg-electric-500 hover:text-obsidian-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
                      >
                        View Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition hover:text-electric-400"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-electric-400 transition hover:text-electric-500"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
        </AnimatePresence>
      </div>
    </section>
  );
}
