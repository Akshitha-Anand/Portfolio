"use client";

import { PointerEvent, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Cpu, Code2, Sparkles } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const GREETING_SESSION_KEY = "akshitha_portfolio_greeting_played_v1";

/**
 * Interactive Hero Portrait:
 * - Preserves Akshitha's actual portrait and identity.
 * - Subtle pointer-driven 3D tilt, parallax labels, and restrained electric-blue glow
 *   on desktop pointers, with simplified behavior on touch devices and full
 *   `prefers-reduced-motion` compliance.
 * - Integrates replaceable `/videos/greeting.mp4` (muted, playsInline, once per
 *   session) with seamless fallback to the static portrait.
 */
export default function HeroPortrait() {
  const { staticSrc, fallbackSrc, greetingVideoSrc, alt } = PORTFOLIO_PROFILE.portrait;

  const [imgSrc, setImgSrc] = useState<string>(staticSrc);
  const [videoAvailable, setVideoAvailable] = useState<boolean>(false);
  const [showVideo, setShowVideo] = useState<boolean>(false);
  const [videoFadingOut, setVideoFadingOut] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Normalized pointer coordinates [-0.5, 0.5]
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 24, mass: 0.6 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  // Subtle 3D tilt & parallax transforms
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const parallaxInverseX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);

  // Restrained electric-blue spotlight tracking pointer (%)
  const glowX = useTransform(smoothX, [-0.5, 0.5], [20, 80]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [20, 80]);
  const spotlightBackground = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(99, 179, 255, 0.18), transparent 72%)`;

  useEffect(() => {
    if (prefersReducedMotion) return;

    let cancelled = false;
    const alreadyPlayed =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(GREETING_SESSION_KEY) === "1";

    if (alreadyPlayed) return;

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
  }, [greetingVideoSrc, prefersReducedMotion]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(Math.max(-0.5, Math.min(0.5, nx)));
    rawY.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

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
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1000 }}
      className="relative mx-auto w-full max-w-[330px] pt-4 sm:max-w-[380px] sm:pt-0 lg:max-w-[400px]"
    >
      {/* Restrained Electric Blue Ambient Aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-electric-600/30 via-electric-500/15 to-sky-400/10 blur-2xl transition-opacity duration-500 ${
          isHovered ? "opacity-100" : "opacity-75"
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 rounded-full bg-electric-500/20 blur-3xl"
      />

      {/* Welcome Bubble (with gentle parallax) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        style={
          prefersReducedMotion ? undefined : { x: parallaxInverseX, y: parallaxY }
        }
        className="obsidian-surface absolute -top-3 right-2 z-20 flex items-center gap-2 rounded-2xl border-electric-500/35 px-3.5 py-2 shadow-electric-glow sm:-right-4"
      >
        <Sparkles className="h-3.5 w-3.5 text-electric-400" />
        <span className="text-xs font-medium text-slate-100">
          Hi! Welcome to my portfolio
        </span>
      </motion.div>

      {/* 3D Tilting Portrait Card */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={`obsidian-card relative overflow-hidden rounded-3xl p-2 transition-shadow duration-300 ${
          isHovered
            ? "border-electric-500/45 shadow-[0_22px_50px_-14px_rgba(37,99,235,0.42)]"
            : "shadow-obsidian"
        }`}
      >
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
            className={`h-full w-full object-cover object-top transition-transform duration-500 ${
              isHovered && !prefersReducedMotion ? "scale-[1.02]" : "scale-100"
            }`}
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

          {/* Pointer-Responsive Blue Spotlight */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBackground }}
              className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Blended Obsidian & Blue Edge Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-transparent to-electric-600/10"
          />

          {/* Layered Bottom Identity Badge */}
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
      </motion.div>

      {/* Subtle Floating Technical Labels (with pointer parallax + restrained float) */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={prefersReducedMotion ? undefined : { x: parallaxX }}
        className="obsidian-surface absolute -left-3 bottom-24 z-20 hidden items-center gap-2 rounded-xl border-electric-500/30 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-obsidian sm:flex"
      >
        <Code2 className="h-3.5 w-3.5 text-electric-400" />
        <span className="font-mono text-[11px]">React &middot; Next.js</span>
      </motion.div>

      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        style={prefersReducedMotion ? undefined : { x: parallaxInverseX }}
        className="obsidian-surface absolute -right-4 bottom-36 z-20 hidden items-center gap-2 rounded-xl border-electric-500/30 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-obsidian sm:flex"
      >
        <Cpu className="h-3.5 w-3.5 text-electric-500" />
        <span className="font-mono text-[11px]">Python &middot; AI/ML</span>
      </motion.div>
    </motion.div>
  );
}
