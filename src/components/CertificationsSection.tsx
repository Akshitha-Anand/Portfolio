"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, ExternalLink, ImageIcon, X } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import type { CertificationItem } from "@/types/portfolio";

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="certifications" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
          Verified Learning
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Certification Gallery
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Select any credential to view certificate media or verification links when
          configured.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.button
            key={cert.id}
            type="button"
            onClick={() => setSelectedCert(cert)}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.38, delay: idx * 0.06 }}
            className="obsidian-card group flex flex-col justify-between rounded-2xl p-5 text-left transition hover:border-electric-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
          >
            <div className="w-full">
              {cert.imageSrc ? (
                <div className="mb-4 overflow-hidden rounded-xl border border-slate-800 bg-obsidian-950">
                  <img
                    src={cert.imageSrc}
                    alt={`${cert.title} certificate`}
                    className="h-32 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="mb-4 flex h-24 items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-obsidian-950/65 text-slate-500">
                  <div className="flex flex-col items-center gap-1.5 text-center">
                    <Award className="h-5 w-5 text-electric-400" />
                    <span className="font-mono text-[10px] uppercase tracking-wider">
                      Certificate Preview Slot
                    </span>
                  </div>
                </div>
              )}

              <p className="font-mono text-xs text-electric-400">{cert.issuer}</p>
              <h3 className="mt-1 font-display text-base font-semibold text-white">
                {cert.title}
              </h3>
            </div>

            <div className="mt-4 flex w-full items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
              <span>Inspect Credential</span>
              {cert.verificationUrl ? (
                <span className="inline-flex items-center gap-1 text-electric-400">
                  Verified Link <ExternalLink className="h-3 w-3" />
                </span>
              ) : (
                <span className="font-mono text-[10px] text-slate-500">
                  URL configurable
                </span>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Expandable Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="obsidian-card w-full max-w-lg rounded-3xl border border-electric-500/35 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-electric-400">
                    {selectedCert.issuer}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:border-electric-500 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                {selectedCert.imageSrc ? (
                  <img
                    src={selectedCert.imageSrc}
                    alt={`${selectedCert.title} certificate`}
                    className="w-full rounded-2xl border border-slate-800 object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-obsidian-950/75 p-8 text-center">
                    <ImageIcon className="h-7 w-7 text-electric-400" />
                    <p className="mt-3 text-xs text-slate-300">
                      Certificate image slot — add{" "}
                      <code className="text-electric-300">imageSrc</code> in{" "}
                      <code className="text-slate-200">src/data/profile.ts</code>.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4 text-xs">
                {selectedCert.verificationUrl ? (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-electric-600 px-4 py-2 font-semibold text-white transition hover:bg-electric-500 hover:text-obsidian-950"
                  >
                    Verify Certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-slate-400">
                    Verification URL not yet configured in src/data/profile.ts
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-slate-300 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
