"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import HeroPortrait from "@/components/HeroPortrait";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { OBSIDIAN_EASE } from "@/lib/motion";

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pb-10 pt-24 sm:px-6 sm:pb-12 sm:pt-28 lg:pt-32"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-electric-500/30 bg-electric-600/10 px-3.5 py-1 text-xs font-medium text-electric-400">
            <Sparkles className="h-3.5 w-3.5" />
            {PORTFOLIO_PROFILE.title}
          </div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white xs:text-4xl sm:text-5xl lg:text-[3.25rem]"
          >
            Where Software Engineering Meets{" "}
            <span className="bg-gradient-to-r from-white via-sky-200 to-electric-500 bg-clip-text text-transparent">
              Artificial Intelligence.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {PORTFOLIO_PROFILE.bio}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: OBSIDIAN_EASE }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="electric-glow inline-flex items-center gap-2 rounded-xl bg-electric-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-electric-500 hover:text-obsidian-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              href="/api/resume"
              download="Akshitha_Anand_Resume.pdf"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-obsidian-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-electric-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
            >
              <FileDown className="h-4 w-4 text-electric-400" />
              Download Resume
            </motion.a>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-400">
            <a
              href={PORTFOLIO_PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-electric-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PORTFOLIO_PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-electric-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PORTFOLIO_PROFILE.contact.emailHref}
              className="inline-flex items-center gap-2 transition hover:text-electric-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
            >
              <Mail className="h-4 w-4" />
              {PORTFOLIO_PROFILE.contact.email}
            </a>
          </div>
        </motion.div>

        <div className="lg:col-span-5">
          <HeroPortrait />
        </div>
      </div>
    </section>
  );
}
