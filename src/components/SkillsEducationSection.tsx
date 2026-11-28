import { Award, BookOpen, Code2, Wrench } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION, SKILLS } from "@/data/portfolio";

export default function SkillsEducationSection() {
  return (
    <section id="credentials" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
          Capabilities &amp; Credentials
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Skills, Education &amp; Recognition
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Technical Skills & Tools */}
        <div className="obsidian-card rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-electric-400">
            <Code2 className="h-5 w-5" />
            <h3 className="text-lg font-semibold text-white">Technical Skills</h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {SKILLS.technical.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-sky-500/20 bg-obsidian-950/75 px-3 py-1.5 text-xs font-medium text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2.5 text-electric-400">
            <Wrench className="h-5 w-5" />
            <h3 className="text-lg font-semibold text-white">Tools &amp; Platforms</h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {SKILLS.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-slate-700/80 bg-obsidian-950/75 px-3 py-1.5 font-mono text-xs text-slate-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="obsidian-card rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-electric-400">
            <BookOpen className="h-5 w-5" />
            <h3 className="text-lg font-semibold text-white">Education</h3>
          </div>
          <div className="mt-4 space-y-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-slate-800/90 bg-obsidian-950/60 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-semibold text-white">{edu.degree}</h4>
                  <span className="rounded-full border border-electric-500/30 bg-electric-600/15 px-2.5 py-0.5 font-mono text-xs text-electric-400">
                    {edu.score}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-300">{edu.institution}</p>
                <p className="mt-1 font-mono text-xs text-slate-400">{edu.period}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="obsidian-card rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-electric-400">
            <Award className="h-5 w-5" />
            <h3 className="text-lg font-semibold text-white">Certifications</h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.id} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500" />
                <span>{cert.title} — {cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Achievements & Hackathons */}
        <div className="obsidian-card rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-electric-400">
            <Award className="h-5 w-5" />
            <h3 className="text-lg font-semibold text-white">
              Achievements &amp; Hackathons
            </h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {ACHIEVEMENTS.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500" />
                <span>{item.title} — {item.organization}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
