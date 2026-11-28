"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { OBSIDIAN_EASE, VIEWPORT_CONFIG } from "@/lib/motion";

const FOCUS_PILLARS = [
  "Computer Science Engineering",
  "Full-Stack Development",
  "AI / ML",
  "Generative AI",
  "Practical Product Engineering",
  "Intelligent Software",
];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.45, ease: OBSIDIAN_EASE }}
        className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-stretch"
      >
        {/* Left: Narrative Introduction */}
        <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
              About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Curious by nature. Engineer by choice.{" "}
              <span className="bg-gradient-to-r from-sky-200 to-electric-500 bg-clip-text text-transparent">
                Builder by passion.
              </span>
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                I am a final-year Computer Science Engineering student at Meenakshi
                Sundararajan Engineering College, focused on building practical,
                scalable software that bridges clean full-stack architecture with
                AI/ML and Generative AI.
              </p>
              <p>
                From engineering role-based corporate learning dashboards and online
                proctoring modules during my React internship at Hexaware, to
                training predictive models for environmental and industrial safety
                applications, I enjoy turning complex problems into reliable,
                user-centered products.
              </p>
            </div>
          </div>

          <div className="mt-7 border-t border-slate-800/80 pt-5">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Core Engineering Focus
            </p>
            <div className="flex flex-wrap gap-2">
              {FOCUS_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-electric-500/25 bg-obsidian-950/75 px-3 py-1.5 text-xs font-medium text-sky-100"
                >
                  <Sparkles className="h-3 w-3 text-electric-400" />
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Academic Snapshot */}
        <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-electric-500">
                <GraduationCap className="h-4 w-4" />
                Academic Snapshot
              </span>
              <span className="rounded-full border border-electric-500/35 bg-electric-600/15 px-3 py-0.5 font-mono text-xs font-semibold text-electric-400">
                CGPA 9.13
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold text-white">
              Meenakshi Sundararajan Engineering College
            </h3>
            <p className="mt-1 text-sm font-medium text-electric-400">
              B.E. Computer Science Engineering
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="rounded-md border border-slate-700/80 bg-obsidian-950/70 px-2.5 py-1 font-mono text-slate-200">
                2023–2027
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-electric-500" />
                Chennai, Tamil Nadu
              </span>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-slate-800/90 bg-obsidian-950/65 p-4">
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <span>
                  <strong className="text-white">Academic Rank Holder</strong>{" "}
                  (2nd &amp; 3rd Semester) — MSEC, Chennai
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <span>
                  <strong className="text-white">H.S.C (94.5%)</strong> &amp; Best
                  Outgoing Student — Sri Sankara Vidyalaya (2023)
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-400">
            <span>Product Engineering &amp; Intelligent Systems</span>
            <a
              href="#skills"
              className="font-mono font-medium text-electric-400 transition hover:text-electric-500"
            >
              Explore Ecosystem &rarr;
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
