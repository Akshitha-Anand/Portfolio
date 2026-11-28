"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, FileText, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

export default function AchievementsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
          Recognition &amp; Participation
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Achievements &amp; Hackathons
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((item, idx) => {
          const Icon =
            item.category === "Hackathon"
              ? Trophy
              : item.category === "Paper Presentation"
                ? FileText
                : Award;

          return (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.38, delay: idx * 0.06 }}
              className="obsidian-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-electric-500/30 bg-electric-600/15 text-electric-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="rounded-md border border-slate-700/80 bg-obsidian-950/75 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">{item.organization}</p>
              </div>

              {item.year && (
                <p className="mt-4 border-t border-slate-800/80 pt-3 font-mono text-xs text-electric-400">
                  {item.year}
                </p>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
