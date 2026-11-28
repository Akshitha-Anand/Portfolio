export type DomainId = "fullstack" | "aiml" | "genai" | "tools";

export interface TechNodeItem {
  id: string;
  name: string;
  description: string;
  appliedIn: string[];
}

export interface TechDomain {
  id: DomainId;
  label: string;
  shortLabel: string;
  tagline: string;
  accentColor: string;
  /** Coordinates in the 600x460 SVG/orbital canvas for desktop */
  position: { x: number; y: number };
  technologies: TechNodeItem[];
}

export const TECH_ECOSYSTEM_CENTER = {
  title: "AKSHITHA",
  subtitle: "ENGINEERING ECOSYSTEM",
} as const;

export const TECH_DOMAINS: TechDomain[] = [
  {
    id: "fullstack",
    label: "FULL STACK",
    shortLabel: "Full Stack",
    tagline: "End-to-end web & mobile interfaces, RESTful services, and relational/NoSQL data layers.",
    accentColor: "#00d2ff",
    position: { x: 145, y: 115 },
    technologies: [
      {
        id: "react",
        name: "React",
        description:
          "Built modular component architectures, role-based corporate learning dashboards, and interactive web platforms.",
        appliedIn: ["Nexpro (Hexaware)", "HerNext", "ReValue", "BorrowBox"],
      },
      {
        id: "react-native",
        name: "React Native",
        description:
          "Cross-platform mobile UI development and rapid device testing workflows.",
        appliedIn: ["Mobile App Prototyping", "Expo Go"],
      },
      {
        id: "javascript",
        name: "JavaScript",
        description:
          "Core client and server application logic, DOM interactivity, and asynchronous API integration.",
        appliedIn: ["ReValue", "Oasis Infobyte", "Nexpro (Hexaware)"],
      },
      {
        id: "html",
        name: "HTML",
        description:
          "Semantic, accessible markup for responsive multi-page web interfaces.",
        appliedIn: ["Oasis Infobyte", "Web Interfaces"],
      },
      {
        id: "css",
        name: "CSS",
        description:
          "Responsive layouts, custom styling systems, and cross-viewport visual polish.",
        appliedIn: ["Oasis Infobyte", "Web Interfaces"],
      },
      {
        id: "bootstrap",
        name: "Bootstrap",
        description:
          "Rapid responsive grid layouts and UI components for web design deliverables.",
        appliedIn: ["Oasis Infobyte"],
      },
      {
        id: "nodejs",
        name: "Node.js",
        description:
          "Server-side runtime powering backend APIs, authentication flows, and business logic.",
        appliedIn: ["HerNext", "ReValue", "BorrowBox"],
      },
      {
        id: "expressjs",
        name: "Express.js",
        description:
          "Structured REST API routing, middleware validation, and backend service orchestration.",
        appliedIn: ["HerNext", "ReValue", "BorrowBox"],
      },
      {
        id: "rest-apis",
        name: "REST APIs",
        description:
          "Designed and integrated clean HTTP endpoints connecting React frontends with backend data stores.",
        appliedIn: ["HerNext", "ReValue", "BorrowBox"],
      },
      {
        id: "mongodb",
        name: "MongoDB",
        description:
          "Document-oriented NoSQL persistence for user profiles, listings, and contact submissions.",
        appliedIn: ["HerNext", "ReValue", "BorrowBox", "Portfolio Backend"],
      },
      {
        id: "mysql",
        name: "MySQL",
        description:
          "Relational database schema design, structured queries, and normalized data management.",
        appliedIn: ["Database Structures (Meta)", "Academic Systems"],
      },
    ],
  },
  {
    id: "aiml",
    label: "AI/ML",
    shortLabel: "AI / ML",
    tagline: "Data-driven prediction, hazard risk assessment, and supervised learning pipelines.",
    accentColor: "#38bdf8",
    position: { x: 455, y: 115 },
    technologies: [
      {
        id: "python",
        name: "Python",
        description:
          "Primary language for data preprocessing, ML model training, and backend AI integration.",
        appliedIn: ["ChemGuard", "Edunet Foundation"],
      },
      {
        id: "regression",
        name: "Regression",
        description:
          "Continuous quantitative forecasting on environmental plastic production and waste datasets.",
        appliedIn: ["Edunet Foundation"],
      },
      {
        id: "classification",
        name: "Classification",
        description:
          "Categorical risk and waste classification models achieving 82% reported accuracy.",
        appliedIn: ["Edunet Foundation", "ChemGuard"],
      },
      {
        id: "machine-learning",
        name: "Machine Learning",
        description:
          "End-to-end training, evaluation, and feature engineering for real-world safety and sustainability problems.",
        appliedIn: ["ChemGuard", "Edunet Foundation"],
      },
      {
        id: "predictive-modelling",
        name: "Predictive Modelling",
        description:
          "Industrial hazard prediction and environmental waste generation forecasting.",
        appliedIn: ["ChemGuard", "Edunet Foundation"],
      },
    ],
  },
  {
    id: "genai",
    label: "GENERATIVE AI",
    shortLabel: "Gen AI",
    tagline: "LLM workflows, structured prompting, and intelligent application features.",
    accentColor: "#60a5fa",
    position: { x: 145, y: 345 },
    technologies: [
      {
        id: "generative-ai",
        name: "Generative AI",
        description:
          "Applying foundation models and Azure ML generative workflows to build intelligent user experiences.",
        appliedIn: ["Microsoft Azure ML Certification", "AI Portfolio Assistant"],
      },
      {
        id: "prompt-engineering",
        name: "Prompt Engineering",
        description:
          "Designing structured, grounded prompts for reliable, domain-accurate AI responses.",
        appliedIn: ["AI Application Workflows", "AI Portfolio Assistant"],
      },
      {
        id: "ai-app-integration",
        name: "AI Application Integration",
        description:
          "Connecting AI/ML capabilities with full-stack web interfaces and server-side APIs.",
        appliedIn: ["ChemGuard", "AI Portfolio Assistant"],
      },
    ],
  },
  {
    id: "tools",
    label: "TOOLS",
    shortLabel: "Tools",
    tagline: "Version control, API testing, UI prototyping, and real-time analytics.",
    accentColor: "#2563eb",
    position: { x: 455, y: 345 },
    technologies: [
      {
        id: "git",
        name: "Git",
        description:
          "Branch management, clean commits, code integration, and merge conflict resolution in team workflows.",
        appliedIn: ["Nexpro (Hexaware)", "All Projects"],
      },
      {
        id: "github",
        name: "GitHub",
        description:
          "Collaborative pull requests, repository management, and team code integration.",
        appliedIn: ["Nexpro (Hexaware)", "HerNext", "ReValue"],
      },
      {
        id: "postman",
        name: "Postman",
        description:
          "API endpoint testing, payload validation, and backend integration debugging.",
        appliedIn: ["HerNext", "ReValue", "BorrowBox"],
      },
      {
        id: "figma",
        name: "Figma",
        description:
          "UI wireframing, layout planning, and visual design handoff for web & mobile apps.",
        appliedIn: ["Web & Mobile UI Design", "ElderCare+"],
      },
      {
        id: "power-bi",
        name: "Power BI",
        description:
          "Real-time business dashboards tracking deal status, assigned team members, and location-wise activities.",
        appliedIn: ["Drumbuffer Analytics"],
      },
      {
        id: "vs-code",
        name: "VS Code",
        description:
          "Primary development environment for full-stack TypeScript, React, and Python engineering.",
        appliedIn: ["All Projects"],
      },
      {
        id: "expo-go",
        name: "Expo Go",
        description:
          "Live mobile previewing and iterative testing for React Native builds.",
        appliedIn: ["React Native Workflows"],
      },
    ],
  },
];
