"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Code2, Sparkles } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const GREETING_SESSION_KEY = "akshitha_portfolio_greeting_played_v1";

/**
 * Displays Akshitha's high-resolution portrait with blended Obsidian/Electric Blue
 * lighting, floating technical labels, welcome bubble, and a replaceable video
 * integration point that falls back gracefully to the static portrait.
 */
export default function HeroPortrait() {
  const { staticSrc, fallbackSrc, greetingVideoSrc, alt } = PORTFOLIO_PROFILE.portrait;

  const [imgSrc, setImgSrc] = useState<string>(staticSrc);
  const [videoAvailable, setVideoAvailable] = useState<boolean>(false);
  const [showVideo, setShowVideo] = useState<boolean>(false);
  const [videoFadingOut, setVideoFadingOut] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;

    const alreadyPlayed =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(GREETING_SESSION_KEY) === "1";

    if (alreadyPlayed) {
      return;
    }

    fetch(greetingVideoSrc, { method: "HEAD" })
      .then((res) => {
        if (!cancelled && res.ok) {
          setVideoAvailable(true);
          setShowVideo(true);
        }
      })
      .catch(() => {
        // Graceful static fallback when no greeting video asset is present
      });

    return () => {
      cancelled = true;
    };
  }, [greetingVideoSrc]);

  const handleVideoEnded = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(GREETING_SESSION_KEY, "1");
    }
    setVideoFadingOut(true);
    window.setTimeout(() => {
      setShowVideo(false);
      setVideoFadingOut(false);
    }, 500);
  };

  const handleVideoError = () => {
    setVideoAvailable(false);
    setShowVideo(false);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-[400px] pt-4 sm:pt-0"
    >
      {/* Electric Blue Rim & Ambient Lighting */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-electric-600/35 via-electric-500/20 to-sky-400/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-electric-500/25 blur-3xl"
      />

      {/* Welcome Bubble */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="obsidian-surface absolute -top-3 right-2 z-20 flex items-center gap-2 rounded-2xl border-electric-500/35 px-3.5 py-2 shadow-electric-glow sm:-right-4"
      >
        <Sparkles className="h-3.5 w-3.5 text-electric-400" />
        <span className="text-xs font-medium text-slate-100">
          Hi! Welcome to my portfolio
        </span>
      </motion.div>

      {/* Main Portrait Card */}
      <div className="obsidian-card relative overflow-hidden rounded-3xl p-2">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-obsidian-900">
          {/* Static High-Resolution Portrait (Always mounted as base & fallback) */}
          <img
            src={imgSrc}
            alt={alt}
            onError={() => {
              if (imgSrc !== fallbackSrc) {
                setImgSrc(fallbackSrc);
              }
            }}
            className="h-full w-full object-cover object-top transition-opacity duration-500"
          />

          {/* Optional Replaceable Greeting Video (Plays once per session) */}
          {videoAvailable && showVideo && (
            <video
              ref={videoRef}
              src={greetingVideoSrc}
              poster={imgSrc}
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnded}
              onError={handleVideoError}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                videoFadingOut ? "opacity-0" : "opacity-100"
              }`}
            />
          )}

          {/* Blended Obsidian & Blue Edge Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-transparent to-electric-600/10"
          />

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-sky-400/20 bg-obsidian-950/80 px-3.5 py-2 backdrop-blur-md">
            <div>
              <p className="font-display text-xs font-semibold text-white">
                Akshitha Anand
              </p>
              <p className="text-[11px] text-electric-400">
                Full-Stack &amp; AI/ML Engineer
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Open to SDE
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Floating Technical Labels */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="obsidian-surface absolute -left-3 bottom-24 z-20 hidden items-center gap-2 rounded-xl border-electric-500/30 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-obsidian sm:flex"
      >
        <Code2 className="h-3.5 w-3.5 text-electric-400" />
        <span className="font-mono text-[11px]">React &middot; Next.js</span>
      </motion.div>

      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="obsidian-surface absolute -right-4 bottom-36 z-20 hidden items-center gap-2 rounded-xl border-electric-500/30 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-obsidian sm:flex"
      >
        <Cpu className="h-3.5 w-3.5 text-electric-500" />
        <span className="font-mono text-[11px]">Python &middot; AI/ML</span>
      </motion.div>
    </motion.div>
  );
}
