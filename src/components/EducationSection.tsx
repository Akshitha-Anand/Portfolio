"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
          Academic Background
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Education
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {EDUCATION.map((edu, index) => (
          <motion.article
            key={edu.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="obsidian-card flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-electric-500/30 bg-electric-600/15 text-electric-400">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <span className="rounded-full border border-electric-500/35 bg-electric-600/15 px-3 py-0.5 font-mono text-xs font-semibold text-electric-300">
                  {edu.score}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                {edu.degree}
              </h3>
              <p className="mt-2 text-sm text-slate-300">{edu.institution}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3.5 text-xs">
              <span className="font-mono text-slate-400">{edu.period}</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-electric-400">
                {edu.level}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
