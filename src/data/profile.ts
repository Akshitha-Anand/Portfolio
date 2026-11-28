import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
} from "@/types/portfolio";

export const PORTFOLIO_PROFILE = {
  name: "Akshitha Anand",
  shortName: "AKSHITHA A",
  title: "Software Development Engineer | Full-Stack & AI/ML",
  location: "Chennai, Tamil Nadu, India",
  bio: "Final-year Computer Science Engineering student with a strong foundation in Java, Python, JavaScript, React, and Full-stack development, with an interest in AI/ML integration. Focused on building scalable, intelligent applications and solving real-world problems.",
  portrait: {
    staticSrc: "/images/portrait.jpg",
    fallbackSrc: "/images/portrait-fallback.jpg",
    greetingVideoSrc: "/videos/greeting.mp4",
    alt: "Akshitha Anand — Software Development Engineer",
  },
  contact: {
    name: "Akshitha Anand",
    phoneDisplay: "8610300650",
    phoneHref: "tel:+918610300650",
    email: "akshithaanand.1306@gmail.com",
    emailHref: "mailto:akshithaanand.1306@gmail.com",
    linkedin: "https://www.linkedin.com/in/akshitha-anand-937b202a1",
    github: "https://github.com/Akshitha-Anand",
  },
} as const;

export const EDUCATION: EducationItem[] = [
  {
    id: "be-cse",
    degree: "B.E. Computer Science Engineering",
    institution: "Meenakshi Sundararajan Engineering College, Chennai",
    period: "2023–2027",
    score: "CGPA: 9.13",
    level: "Undergraduate",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Sri Sankara Vidyalaya, Chennai",
    period: "2023",
    score: "94.5%",
    level: "HSC",
  },
  {
    id: "sslc",
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Sri Sankara Vidyalaya, Chennai",
    period: "2021",
    score: "100%",
    level: "SSLC",
  },
];

export const SKILLS = {
  technical: [
    "Python",
    "Java",
    "JavaScript",
    "TypeScript",
    "React",
    "React Native",
    "Node.js",
    "Express.js",
    "FastAPI",
    "REST API",
    "MySQL",
    "MongoDB",
    "HTML & CSS",
    "Bootstrap",
    "Prompt Engineering & Gen AI",
  ],
  tools: ["Power BI", "Git & GitHub", "Postman", "Figma", "Expo Go", "VS Code", "MS Office"],
};

/**
 * Editable Certification Gallery Data.
 * Add `imageSrc` (under /public/images/certificates/...) and `verificationUrl`
 * when ready; do not invent unverified IDs or URLs.
 */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "azure-ml-genai",
    title: "Generative AI Models in Azure Machine Learning",
    issuer: "Microsoft",
  },
  {
    id: "accenture-forage",
    title: "Software Engineering Job Simulation",
    issuer: "Accenture via Forage",
  },
  {
    id: "meta-db",
    title: "Database Structures and Management",
    issuer: "Meta",
  },
  {
    id: "google-agile",
    title: "Agile Project Management",
    issuer: "Google",
  },
  {
    id: "guvi-ai-india",
    title: "AI for India 2.0",
    issuer: "Guvi",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "rank-holder",
    title: "Academic Rank Holder (2nd & 3rd Semesters)",
    organization: "Meenakshi Sundararajan Engineering College (MSEC), Chennai",
    category: "Academic",
  },
  {
    id: "best-outgoing",
    title: "Best Outgoing Student",
    organization: "Sri Sankara Vidyalaya, Chennai",
    year: "2023",
    category: "Academic",
  },
  {
    id: "greenhack",
    title: "GreenHack 2.0",
    organization: "SSN College of Engineering",
    category: "Hackathon",
  },
  {
    id: "chemminothon",
    title: "Chemminothon",
    organization: "Sri Venkateswara College of Engineering (SVCE)",
    category: "Hackathon",
  },
  {
    id: "eldercare-paper",
    title: "Paper Presentation — “ElderCare+”",
    organization: "Easwari Engineering College",
    category: "Paper Presentation",
  },
];
