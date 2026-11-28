import type { ExperienceItem } from "@/types/portfolio";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "hexaware",
    role: "React Intern",
    company: "Hexaware",
    startDate: "08 April 2026",
    endDate: "08 October 2026",
    durationLabel: "08 April 2026 – 08 October 2026",
    status: "Completed",
    summary:
      "Engineered role-based frontend dashboards and online assessment proctoring workflows for Nexpro, a production-level corporate learning platform.",
    highlights: [
      "Developed four role-based dashboards for Nexpro using React.",
      "Implemented an online assessment proctoring module.",
      "Worked on candidate video recording and monitoring for malpractice detection.",
      "Used Git and GitHub for branch management, code integration, and merge conflict resolution.",
    ],
    technologies: ["React", "JavaScript", "Git", "GitHub", "Video Monitoring"],
  },
  {
    id: "edunet",
    role: "AI Intern",
    company: "Edunet Foundation",
    startDate: "August 2025",
    endDate: "September 2025",
    durationLabel: "August–September 2025",
    status: "Completed",
    summary:
      "Built an ML-based prediction system for plastic production and waste generation using environmental datasets.",
    highlights: [
      "Worked on an ML-based prediction system for plastic production and waste generation using environmental datasets.",
      "Applied regression and classification models with a resume-reported accuracy of 82%.",
    ],
    technologies: ["Python", "Machine Learning", "Regression", "Classification"],
  },
  {
    id: "oasis-infobyte",
    role: "Web Development and Design Intern",
    company: "Oasis Infobyte",
    startDate: "July 2025",
    endDate: "August 2025",
    durationLabel: "July–August 2025",
    status: "Completed",
    summary:
      "Designed and built responsive web pages and a personal portfolio website.",
    highlights: [
      "Developed responsive web pages and a personal portfolio website using HTML, CSS, JavaScript, and Bootstrap.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
  {
    id: "drumbuffer",
    role: "Power BI Analyst",
    company: "Drumbuffer Analytics Pvt. Ltd.",
    startDate: "January 2025",
    endDate: "January 2025",
    durationLabel: "January 2025 – January 2025",
    status: "Completed",
    summary:
      "Created an interactive Power BI dashboard using real-time business data.",
    highlights: [
      "Developed a Power BI dashboard to track deal status, assigned team members, and location-wise activities.",
    ],
    technologies: ["Power BI", "Business Analytics", "Data Visualization"],
  },
];
