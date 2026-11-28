"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileDown, Menu, Terminal, X } from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Expertise", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "ai-lab", label: "AI Lab", href: "#ai-lab" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-3 z-50 mx-auto max-w-6xl px-3 sm:px-6"
    >
      <div
        className={`obsidian-surface flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? "border-electric-500/30 bg-obsidian-950/90 shadow-electric-lg"
            : "border-sky-500/15 bg-obsidian-950/75"
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-wider text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-electric-500/40 bg-electric-600/15 text-electric-500">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-display">
            AKSHITHA <span className="text-electric-500">ANAND</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 ${
                  isActive ? "text-white" : "text-slate-300 hover:text-electric-400"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "activeNavPill"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-electric-500/40 bg-electric-600/20"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="/api/resume"
            download="Akshitha_Anand_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-electric-500/40 bg-electric-600/20 px-3.5 py-1.5 text-xs font-semibold text-electric-300 transition hover:bg-electric-500 hover:text-obsidian-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
          >
            <FileDown className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="rounded-xl border border-slate-700/80 p-2 text-slate-300 transition hover:border-electric-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="obsidian-surface mt-2 rounded-2xl p-4 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "border border-electric-500/35 bg-electric-600/20 text-white"
                        : "text-slate-300 hover:bg-slate-800/60 hover:text-electric-400"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/api/resume"
                download="Akshitha_Anand_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500 hover:text-obsidian-950"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
