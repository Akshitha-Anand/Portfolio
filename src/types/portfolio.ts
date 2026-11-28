export type ProjectStatus = "completed" | "in-progress" | "planned";

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectCaseStudy {
  problemStatement?: string;
  motivation?: string;
  solutionOverview?: string;
  features?: string[];
  architectureLayers?: string[];
  contributions?: string[];
  screenshots?: ProjectScreenshot[];
  challengesAndSolutions?: ProjectChallenge[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  status: ProjectStatus;
  category: "Full-Stack" | "AI / ML" | "Enterprise / Internship" | "Mobile / Campus";
  contextLabel?: string;
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  screenshot?: string;
  caseStudy?: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  durationLabel: string;
  status: "Completed" | "In Progress";
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  level: "Undergraduate" | "HSC" | "SSLC";
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year?: string;
  category: "Academic" | "Hackathon" | "Paper Presentation";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  /** Optional path under /public/images/certificates/ */
  imageSrc?: string;
  /** Optional external verification URL */
  verificationUrl?: string;
}

export interface ContactInfo {
  name: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  linkedin: string;
  github: string;
}
