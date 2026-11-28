import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  ImageIcon,
  Layers,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/layout/Footer";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

function CaseStudyPlaceholder({ fieldLabel }: { fieldLabel: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-700/90 bg-obsidian-950/60 px-4 py-3 text-xs text-slate-400">
      <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300/90">
        Awaiting Confirmation
      </span>{" "}
      — {fieldLabel} will be populated once supplied in{" "}
      <code className="text-slate-300">src/data/projects.ts</code>.
    </div>
  );
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;
  const cs = project.caseStudy;

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6 md:pt-32">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-electric-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Projects
        </Link>

        {/* Header */}
        <header className="obsidian-card mt-6 rounded-3xl p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-electric-400">
              <Layers className="h-3.5 w-3.5" />
              {project.category}
              {project.contextLabel ? ` · ${project.contextLabel}` : ""}
            </span>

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

          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-base font-medium text-electric-400 sm:text-lg">
            {project.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.summary}
          </p>
        </header>

        {/* 10 Structured Case Study Sections */}
        <div className="mt-8 grid gap-6">
          {/* 1. Problem Statement */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              1. Problem Statement
            </h2>
            <div className="mt-3 text-sm leading-relaxed text-slate-300">
              {cs?.problemStatement ? (
                <p>{cs.problemStatement}</p>
              ) : (
                <CaseStudyPlaceholder fieldLabel="Problem statement" />
              )}
            </div>
          </section>

          {/* 2. Project Motivation */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              2. Project Motivation
            </h2>
            <div className="mt-3 text-sm leading-relaxed text-slate-300">
              {cs?.motivation ? (
                <p>{cs.motivation}</p>
              ) : (
                <CaseStudyPlaceholder fieldLabel="Project motivation" />
              )}
            </div>
          </section>

          {/* 3. Solution Overview */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              3. Solution Overview
            </h2>
            <div className="mt-3 text-sm leading-relaxed text-slate-300">
              {cs?.solutionOverview ? (
                <p>{cs.solutionOverview}</p>
              ) : (
                <CaseStudyPlaceholder fieldLabel="Solution overview" />
              )}
            </div>
          </section>

          {/* 4. Features */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              4. Key Features
            </h2>
            <div className="mt-3 text-sm text-slate-300">
              {cs?.features && cs.features.length > 0 ? (
                <ul className="space-y-2">
                  {cs.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <CaseStudyPlaceholder fieldLabel="Feature list" />
              )}
            </div>
          </section>

          {/* 5. Architecture Diagram */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              5. Architecture Diagram
            </h2>
            <div className="mt-3">
              {cs?.architectureLayers && cs.architectureLayers.length > 0 ? (
                <div className="flex flex-wrap items-center gap-3">
                  {cs.architectureLayers.map((layer, idx) => (
                    <div
                      key={layer}
                      className="rounded-xl border border-electric-500/30 bg-obsidian-950/80 px-4 py-2.5 font-mono text-xs text-sky-200"
                    >
                      {idx + 1}. {layer}
                    </div>
                  ))}
                </div>
              ) : (
                <CaseStudyPlaceholder fieldLabel="Architecture diagram / system flow" />
              )}
            </div>
          </section>

          {/* 6. Technologies Used */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              6. Technologies Used
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-electric-500/25 bg-obsidian-950/75 px-3 py-1.5 font-mono text-xs text-sky-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 7. Individual Contributions */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              7. My Individual Contributions
            </h2>
            <div className="mt-3 text-sm text-slate-300">
              {cs?.contributions && cs.contributions.length > 0 ? (
                <ul className="space-y-2">
                  {cs.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <CaseStudyPlaceholder fieldLabel="Individual contributions breakdown" />
              )}
            </div>
          </section>

          {/* 8. Screenshots */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              8. Screenshots
            </h2>
            <div className="mt-3">
              {cs?.screenshots && cs.screenshots.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {cs.screenshots.map((shot) => (
                    <figure
                      key={shot.src}
                      className="overflow-hidden rounded-xl border border-slate-800 bg-obsidian-950"
                    >
                      <img
                        src={shot.src}
                        alt={shot.caption}
                        className="h-48 w-full object-cover"
                      />
                      <figcaption className="px-3 py-2 text-xs text-slate-400">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-700/90 bg-obsidian-950/60 px-4 py-4 text-xs text-slate-400">
                  <ImageIcon className="h-5 w-5 shrink-0 text-electric-400" />
                  <span>
                    <strong className="font-mono text-amber-300/90">
                      Awaiting Screenshots
                    </strong>{" "}
                    — Add verified image paths under{" "}
                    <code className="text-slate-300">public/images/projects/</code> in{" "}
                    <code className="text-slate-300">src/data/projects.ts</code>.
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* 9. Challenges and Solutions */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              9. Challenges &amp; Solutions
            </h2>
            <div className="mt-3 text-sm text-slate-300">
              {cs?.challengesAndSolutions && cs.challengesAndSolutions.length > 0 ? (
                <div className="space-y-3">
                  {cs.challengesAndSolutions.map((entry, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-800 bg-obsidian-950/70 p-4"
                    >
                      <p>
                        <strong className="text-white">Challenge:</strong>{" "}
                        {entry.challenge}
                      </p>
                      <p className="mt-1.5">
                        <strong className="text-electric-400">Solution:</strong>{" "}
                        {entry.solution}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <CaseStudyPlaceholder fieldLabel="Engineering challenges and solutions" />
              )}
            </div>
          </section>

          {/* 10. GitHub & Live Demo Links */}
          <section className="obsidian-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              10. Repository &amp; Live Demo Links
            </h2>
            <div className="mt-3">
              {project.repoUrl || project.liveUrl ? (
                <div className="flex flex-wrap gap-3">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-obsidian-950 px-4 py-2 text-xs font-semibold text-white transition hover:border-electric-500"
                    >
                      <Github className="h-4 w-4 text-electric-400" />
                      View GitHub Repository
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-electric-500 hover:text-obsidian-950"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open Live Demo
                    </a>
                  )}
                </div>
              ) : (
                <CaseStudyPlaceholder fieldLabel="GitHub repository and live deployment URLs" />
              )}
            </div>
          </section>
        </div>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Case study navigation"
          className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-800/80 pt-6 sm:flex-row"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="obsidian-card inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium text-slate-300 transition hover:text-electric-400"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous: {prevProject.title}
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="obsidian-card inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium text-slate-300 transition hover:text-electric-400"
            >
              Next: {nextProject.title}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </nav>
      </main>

      <Footer />
    </div>
  );
}
