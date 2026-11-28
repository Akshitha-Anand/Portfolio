import type { ProjectItem } from "@/types/portfolio";

/**
 * Structured, editable Project Content Layer.
 *
 * How to add, update, or remove a project:
 * 1. Edit or append an entry in `PROJECTS` below.
 * 2. Keep `status` accurate ("completed" | "in-progress" | "planned").
 * 3. Optional fields (`repoUrl`, `liveUrl`, `screenshot`, `caseStudy.*`) should
 *    remain omitted until verified details are ready — the UI renders clearly
 *    labeled awaiting-confirmation slots without fabricating metrics or links.
 */

export type { ProjectItem, ProjectStatus, ProjectCaseStudy } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    id: "nexpro",
    slug: "nexpro",
    title: "Nexpro",
    subtitle: "Corporate Learning Platform",
    summary:
      "Production-level corporate learning platform contributed to during my React Internship at Hexaware, featuring four role-based dashboards and an online assessment proctoring module.",
    status: "completed",
    category: "Enterprise / Internship",
    contextLabel: "Hexaware Internship",
    techStack: ["React", "JavaScript", "Git", "GitHub", "Video Monitoring"],
    caseStudy: {
      solutionOverview:
        "Contributed to a production-level corporate learning platform with dedicated role-based dashboards and integrated online assessment proctoring.",
      contributions: [
        "Developed four role-based dashboards using React.",
        "Implemented an online assessment proctoring module.",
        "Worked on candidate video recording and monitoring for malpractice detection.",
        "Used Git and GitHub for branch management, code integration, and merge conflict resolution.",
      ],
    },
  },
  {
    id: "hernext",
    slug: "hernext",
    title: "HerNext",
    subtitle: "Women-Centric Alumni Association Platform",
    summary:
      "Developed a professional networking and mentorship platform connecting women alumni and students using React, TypeScript, Node.js, Express.js, MongoDB, and REST APIs.",
    status: "completed",
    category: "Full-Stack",
    techStack: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    caseStudy: {
      solutionOverview:
        "Full-stack networking and mentorship platform built with a React + TypeScript frontend and Node.js, Express.js, MongoDB, and REST API backend.",
    },
  },
  {
    id: "chemguard",
    slug: "chemguard",
    title: "ChemGuard",
    subtitle: "AI-Powered Industrial Safety Application",
    summary:
      "Developed an AI-powered application for industrial hazard prediction and risk assessment using Python and machine learning.",
    status: "completed",
    category: "AI / ML",
    techStack: ["Python", "Machine Learning"],
    caseStudy: {
      solutionOverview:
        "AI-powered industrial safety application leveraging Python and machine learning for hazard prediction and risk assessment.",
    },
  },
  {
    id: "revalue",
    slug: "revalue",
    title: "ReValue",
    subtitle: "Turn Your Waste into Wealth",
    summary:
      "Developed a waste-management platform connecting users, collectors, and industries using React, JavaScript, Node.js, Express.js, MongoDB, and REST APIs.",
    status: "completed",
    category: "Full-Stack",
    techStack: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    caseStudy: {
      solutionOverview:
        "Full-stack waste-management platform connecting users, collectors, and industries via REST APIs and MongoDB.",
    },
  },
  {
    id: "borrowbox",
    slug: "borrowbox",
    title: "BorrowBox",
    subtitle: "Intra-Campus Student Platform",
    summary:
      "Developing a student platform for campus resource sharing and borrowing using the MERN stack.",
    status: "in-progress",
    category: "Mobile / Campus",
    contextLabel: "Ongoing",
    techStack: ["MongoDB", "Express.js", "React", "Node.js"],
    caseStudy: {
      solutionOverview:
        "Ongoing MERN stack platform designed for intra-campus student resource sharing and borrowing.",
    },
  },
];
